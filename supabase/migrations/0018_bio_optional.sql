-- "About you" (profiles.bio) is now optional on the student application.
--
-- An application is complete without it, so an admin can approve one that
-- leaves it blank. The portal shows the same rule in src/lib/application.ts.
--
-- This file is safe to run more than once.

create or replace function app.application_complete(p public.profiles)
returns boolean
language sql stable set search_path = ''
as $$
  select coalesce(btrim(p.full_name), '') <> ''
     and p.school is not null
     and coalesce(btrim(p.program), '') <> ''
     and p.grad_year is not null
     and coalesce(btrim(p.phone), '') <> ''
     and p.resume_path is not null
$$;
