-- Phone number and project interests on the student application.
--
-- The phone number is required: an application without one is incomplete and
-- an admin cannot approve it. Project interests are optional, one or two
-- sentences about the projects the student would like to work on.
--
-- Only the student and an admin can read a profile row (migration 0001), so
-- the phone number is not visible to sponsors or other students.
--
-- This file is safe to run more than once.

-- 1. The columns.
alter table public.profiles add column if not exists phone text;
alter table public.profiles add column if not exists project_interests text;

comment on column public.profiles.phone is
  'The student''s phone number, as they typed it. Required for a complete application.';
comment on column public.profiles.project_interests is
  'Optional. One or two sentences about the projects the student is interested in.';

-- Loose limits. The form checks the format; these stop abuse.
alter table public.profiles drop constraint if exists profiles_phone_len_ck;
alter table public.profiles add constraint profiles_phone_len_ck
  check (phone is null or char_length(phone) <= 40);

alter table public.profiles drop constraint if exists profiles_project_interests_len_ck;
alter table public.profiles add constraint profiles_project_interests_len_ck
  check (project_interests is null or char_length(project_interests) <= 600);

grant update (phone, project_interests) on table public.profiles to authenticated;

-- 2. The decision snapshot keeps the new fields too.
alter table public.application_decisions add column if not exists phone text;
alter table public.application_decisions add column if not exists project_interests text;

-- 3. Signup copies the new fields from user_metadata. This replaces the
-- function in 0001; only the two new columns are added.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  v_role public.user_role;
  v_auto boolean;
  v_status public.member_status;
begin
  v_role := coalesce((new.raw_app_meta_data ->> 'role')::public.user_role, 'student');

  select (s.value)::boolean into v_auto
  from public.app_settings s
  where s.key = 'auto_approve_students';

  if v_role in ('admin', 'announcements', 'sponsor') then
    v_status := 'approved';
  elsif coalesce(v_auto, false) then
    v_status := 'approved';
  else
    v_status := 'pending';
  end if;

  insert into public.profiles (
    id, role, status, email, full_name, school, program, grad_year,
    bio, linkedin_url, portfolio_url, org_slug, approved_at,
    phone, project_interests
  )
  values (
    new.id,
    v_role,
    v_status,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    new.raw_user_meta_data ->> 'school',
    new.raw_user_meta_data ->> 'program',
    -- A bad number must not stop the signup.
    nullif(regexp_replace(
      coalesce(new.raw_user_meta_data ->> 'grad_year', ''), '\D', '', 'g'), '')::int,
    new.raw_user_meta_data ->> 'bio',
    new.raw_user_meta_data ->> 'linkedin_url',
    new.raw_user_meta_data ->> 'portfolio_url',
    new.raw_app_meta_data ->> 'org_slug',
    case when v_status = 'approved' then now() end,
    -- Over-long values must not stop the signup either. The student can fix
    -- them in the portal.
    nullif(left(btrim(coalesce(new.raw_user_meta_data ->> 'phone', '')), 40), ''),
    nullif(left(btrim(coalesce(new.raw_user_meta_data ->> 'project_interests', '')), 600), '')
  );

  return new;
end;
$$;

-- 4. Completeness now needs a phone number. The portal shows the same rule in
-- src/lib/application.ts.
create or replace function app.application_complete(p public.profiles)
returns boolean
language sql stable set search_path = ''
as $$
  select coalesce(btrim(p.full_name), '') <> ''
     and p.school is not null
     and coalesce(btrim(p.program), '') <> ''
     and p.grad_year is not null
     and coalesce(btrim(p.bio), '') <> ''
     and coalesce(btrim(p.phone), '') <> ''
     and p.resume_path is not null
$$;

-- 5. The admin decision, with the new fields in the snapshot. This replaces
-- the function in 0015.
create or replace function public.approve_member(p_user_id uuid, p_approve boolean default true)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v public.profiles;
begin
  if not app.is_admin() then
    raise exception 'not allowed' using errcode = '42501';
  end if;

  select * into v from public.profiles where id = p_user_id for update;
  if not found then
    raise exception 'That account does not exist.' using errcode = 'P0002';
  end if;

  if v.role = 'student' and p_approve and not app.application_complete(v) then
    raise exception 'The application is not complete. It needs every required field and a resume.'
      using errcode = '22023';
  end if;

  update public.profiles
  set status = case when p_approve then 'approved'::public.member_status
                    else 'rejected'::public.member_status end,
      approved_at = case when p_approve then now() end,
      approved_by = (select auth.uid())
  where id = p_user_id;

  if v.role = 'student' then
    insert into public.application_decisions (
      profile_id, decision, submitted_at, decided_by,
      full_name, school, program, grad_year, bio,
      linkedin_url, portfolio_url, resume_path,
      phone, project_interests
    )
    values (
      v.id,
      case when p_approve then 'approved'::public.member_status
           else 'rejected'::public.member_status end,
      v.submitted_at,
      (select auth.uid()),
      v.full_name, v.school, v.program, v.grad_year, v.bio,
      v.linkedin_url, v.portfolio_url, v.resume_path,
      v.phone, v.project_interests
    );
  end if;
end;
$$;

revoke execute on function public.approve_member(uuid, boolean) from public, anon;
grant execute on function public.approve_member(uuid, boolean) to authenticated;
