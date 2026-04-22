-- Duke DSP member portal — initial schema.
-- Run this in the Supabase SQL editor, or via the Supabase CLI:
--   supabase db push

------------------------------------------------------------
-- 1. Roster of approved members (gate portal access by email)
------------------------------------------------------------
create table if not exists public.members (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  full_name text,
  role text not null default 'brother' check (role in ('brother', 'alum', 'admin')),
  created_at timestamptz not null default now()
);

comment on table public.members is
  'Approved chapter members. An email must appear here for that account to be treated as a brother.';

------------------------------------------------------------
-- 2. Alumni directory
------------------------------------------------------------
create table if not exists public.alumni (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null,
  grad_year int,
  industry text,
  company text,
  role text,
  city text,
  linkedin_url text,
  email text,
  bio text,
  open_to_coffee boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists alumni_grad_year_idx on public.alumni (grad_year desc);
create index if not exists alumni_industry_idx on public.alumni (industry);

------------------------------------------------------------
-- 3. Resources (links + files in storage bucket "resources")
------------------------------------------------------------
create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category text,
  url text,
  storage_path text,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  check (url is not null or storage_path is not null)
);

create index if not exists resources_category_idx on public.resources (category);
create index if not exists resources_created_at_idx on public.resources (created_at desc);

------------------------------------------------------------
-- 4. Helper: is the current authenticated user a chapter member?
------------------------------------------------------------
create or replace function public.is_member()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.members m
    where m.email = (auth.jwt() ->> 'email')
  );
$$;

------------------------------------------------------------
-- 5. Row Level Security
------------------------------------------------------------
alter table public.members enable row level security;
alter table public.alumni  enable row level security;
alter table public.resources enable row level security;

-- Members can read the roster (to see who's in the chapter).
drop policy if exists "members_read_self_chapter" on public.members;
create policy "members_read_self_chapter"
  on public.members for select
  using (public.is_member());

-- Alumni directory: readable by any authenticated chapter member.
drop policy if exists "alumni_read_members" on public.alumni;
create policy "alumni_read_members"
  on public.alumni for select
  using (public.is_member());

-- Only admins can write to the alumni directory.
drop policy if exists "alumni_write_admin" on public.alumni;
create policy "alumni_write_admin"
  on public.alumni for all
  using (
    exists (
      select 1 from public.members m
      where m.email = (auth.jwt() ->> 'email') and m.role = 'admin'
    )
  )
  with check (
    exists (
      select 1 from public.members m
      where m.email = (auth.jwt() ->> 'email') and m.role = 'admin'
    )
  );

-- Resources: readable by members, writable by admins.
drop policy if exists "resources_read_members" on public.resources;
create policy "resources_read_members"
  on public.resources for select
  using (public.is_member());

drop policy if exists "resources_write_admin" on public.resources;
create policy "resources_write_admin"
  on public.resources for all
  using (
    exists (
      select 1 from public.members m
      where m.email = (auth.jwt() ->> 'email') and m.role = 'admin'
    )
  )
  with check (
    exists (
      select 1 from public.members m
      where m.email = (auth.jwt() ->> 'email') and m.role = 'admin'
    )
  );

------------------------------------------------------------
-- 6. Storage bucket for resource files
------------------------------------------------------------
-- Create the bucket via the Supabase dashboard (Storage → New bucket → "resources", private).
-- Then apply these policies in Storage → Policies → resources:
--
--   Policy: "members can read"
--     Operation: SELECT
--     Definition: bucket_id = 'resources' and public.is_member()
--
--   Policy: "admins can write"
--     Operations: INSERT, UPDATE, DELETE
--     Definition:
--       bucket_id = 'resources'
--       and exists (
--         select 1 from public.members m
--         where m.email = (auth.jwt() ->> 'email') and m.role = 'admin'
--       )
