-- PROFIQUE website: leads and the admin panel.
-- Run everything in the Supabase SQL editor. It can be run again without losing any lead.

-- 1. Leads from the brief form
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) <= 100),
  email text not null check (char_length(email) <= 200),
  phone text check (char_length(phone) <= 30),
  company text check (char_length(company) <= 120),
  needs text[] not null,
  timeline text not null,
  message text not null check (char_length(message) <= 4000),
  status text not null default 'new'
);

-- For the follow-up in the admin panel
alter table public.leads add column if not exists note text not null default '';
alter table public.leads add column if not exists updated_at timestamptz not null default now();

alter table public.leads drop constraint if exists leads_status_check;
alter table public.leads add constraint leads_status_check check (status in ('new', 'contacted', 'won', 'lost'));
alter table public.leads drop constraint if exists leads_note_check;
alter table public.leads add constraint leads_note_check check (char_length(note) <= 4000);

-- The newest leads, and the newest of one status, are found without reading the whole table
create index if not exists leads_created_at on public.leads (created_at desc);
create index if not exists leads_status_created_at on public.leads (status, created_at desc);

-- 2. Who may open the admin panel
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create schema if not exists private;

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

revoke all on function private.is_admin() from public;
grant usage on schema private to authenticated;
grant execute on function private.is_admin() to authenticated;

-- 3. The time of the last change
create or replace function private.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists leads_touch_updated_at on public.leads;
create trigger leads_touch_updated_at before update on public.leads
  for each row execute function private.touch_updated_at();

-- 4. Access. Visitors can do nothing here. Admins read and delete leads, and change only the status and the note.
--    The website's server adds leads with the secret key.
alter table public.leads enable row level security;
alter table public.admins enable row level security;

revoke all on public.leads, public.admins from anon, authenticated;
grant select, delete on public.leads to authenticated;
grant update (status, note) on public.leads to authenticated;
grant select, insert, update, delete on public.leads, public.admins to service_role;

drop policy if exists "Admins read leads" on public.leads;
create policy "Admins read leads" on public.leads
  for select to authenticated using ((select private.is_admin()));

drop policy if exists "Admins update leads" on public.leads;
create policy "Admins update leads" on public.leads
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

drop policy if exists "Admins delete leads" on public.leads;
create policy "Admins delete leads" on public.leads
  for delete to authenticated using ((select private.is_admin()));
