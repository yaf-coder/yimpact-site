-- Mentors and their gated contact details.
--
-- The same split as migration 0004. Every reader, with or without an account,
-- reads public.mentors: a name, a photo, a title and a description. The
-- contact details live in public.mentor_contacts. An anonymous reader holds no
-- privilege on that table, and RLS gives a signed-in reader a row only when
-- they are an approved member (or an admin).
--
-- Do not move a contact column into public.mentors. Anything the browser gets
-- is readable in the developer tools.
--
-- This file is safe to run more than once.

create table if not exists public.mentors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  title text not null default '',
  affiliation text,
  bio text not null default '',
  photo_url text,
  is_published boolean not null default true,
  sort_order int not null default 100,
  created_at timestamptz not null default now(),
  -- Stop an admin who pastes an address or a link into a public field.
  constraint mentors_bio_clean_ck check (bio !~* '(@|https?://)'),
  constraint mentors_title_clean_ck check (title !~* '(@|https?://)')
);
alter table public.mentors enable row level security;

comment on column public.mentors.bio is
  'Every reader sees this text. Do not write an address or a link here.';
comment on column public.mentors.photo_url is
  'A path under public/ in the site, or an absolute https URL.';

-- Only an approved member reads this table. An anonymous reader gets nothing.
create table if not exists public.mentor_contacts (
  mentor_id uuid primary key references public.mentors on delete cascade,
  email text,
  phone text,
  linkedin_url text,
  booking_url text,
  updated_at timestamptz not null default now()
);
alter table public.mentor_contacts enable row level security;

-- Supabase gives every privilege on a new table to anon and authenticated.
revoke all on table public.mentors from anon, authenticated;
revoke all on table public.mentor_contacts from anon, authenticated;

grant select on table public.mentors to anon, authenticated;
grant insert, update, delete on table public.mentors to authenticated;

-- anon gets no privilege here at all. PostgREST answers 403.
grant select, insert, update, delete on table public.mentor_contacts to authenticated;

create index if not exists mentors_sort_idx on public.mentors (sort_order, name)
  where is_published;

drop policy if exists "anyone reads a published mentor" on public.mentors;
create policy "anyone reads a published mentor" on public.mentors
  for select to anon, authenticated
  using (is_published);

drop policy if exists "admin writes a mentor" on public.mentors;
create policy "admin writes a mentor" on public.mentors
  for all to authenticated
  using ((select app.is_admin()))
  with check ((select app.is_admin()));

drop policy if exists "approved member reads a mentor contact" on public.mentor_contacts;
create policy "approved member reads a mentor contact" on public.mentor_contacts
  for select to authenticated
  using ((select app.is_approved_member()));

drop policy if exists "admin writes a mentor contact" on public.mentor_contacts;
create policy "admin writes a mentor contact" on public.mentor_contacts
  for all to authenticated
  using ((select app.is_admin()))
  with check ((select app.is_admin()));

-- Placeholder mentors for the demo. The people are invented. The addresses use
-- example.com. Delete these rows before launch:
--   delete from public.mentors where id::text like '00000000-0000-4000-8000-0000000000%';
insert into public.mentors (id, name, title, affiliation, bio, photo_url, sort_order)
values
  ('00000000-0000-4000-8000-000000000001', 'Dana Whitfield', 'Climate finance',
   'Partner, Greenline Capital',
   'Fifteen years structuring blended-finance deals for clean energy in emerging markets. Happy to pressure-test a revenue model or a grant budget.',
   '/mentors/dana-whitfield.svg', 10),
  ('00000000-0000-4000-8000-000000000002', 'Marcus Oyelaran', 'Public health',
   'Program Director, Harbor Health Initiative',
   'Runs community health programs across three states. Mentors teams on pilot design, outcome measures and working with local health departments.',
   '/mentors/marcus-oyelaran.svg', 20),
  ('00000000-0000-4000-8000-000000000003', 'Priya Natarajan', 'Product and engineering',
   'Engineering Lead, Northwind Labs',
   'Has shipped civic-tech products used by two million people. Good for scoping an MVP, picking a stack, and cutting a roadmap down to what matters.',
   '/mentors/priya-natarajan.svg', 30),
  ('00000000-0000-4000-8000-000000000004', 'Elena Vasquez', 'Policy and law',
   'Senior Counsel, Civic Rights Project',
   'Works at the edge of technology policy and civil rights. Helps teams read the regulatory landscape and avoid the legal traps early-stage ventures hit.',
   '/mentors/elena-vasquez.svg', 40),
  ('00000000-0000-4000-8000-000000000005', 'Tom Brennan', 'Founding and fundraising',
   'Founder, Lighthouse Learning',
   'Built and sold an education nonprofit, then started a second one. Talks through pitch decks, first hires, and how to find the first ten funders.',
   '/mentors/tom-brennan.svg', 50)
on conflict (id) do nothing;

insert into public.mentor_contacts (mentor_id, email, phone, linkedin_url, booking_url)
values
  ('00000000-0000-4000-8000-000000000001', 'dana.whitfield@example.com', null,
   'https://www.linkedin.com/in/example-dana', 'https://cal.example.com/dana'),
  ('00000000-0000-4000-8000-000000000002', 'marcus.oyelaran@example.com', '(203) 555-0142',
   'https://www.linkedin.com/in/example-marcus', null),
  ('00000000-0000-4000-8000-000000000003', 'priya.natarajan@example.com', null,
   'https://www.linkedin.com/in/example-priya', 'https://cal.example.com/priya'),
  ('00000000-0000-4000-8000-000000000004', 'elena.vasquez@example.com', null,
   'https://www.linkedin.com/in/example-elena', null),
  ('00000000-0000-4000-8000-000000000005', 'tom.brennan@example.com', '(203) 555-0187',
   null, 'https://cal.example.com/tom')
on conflict (mentor_id) do nothing;
