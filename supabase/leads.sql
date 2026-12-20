-- Run once in the Supabase SQL editor. Leads from the website's brief form.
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
  -- For your own follow-up: new, contacted, won, lost
  status text not null default 'new'
);

create index if not exists leads_created_at on public.leads (created_at desc);

-- Nobody can read or write leads from a browser. Only the website's server, with the secret key, can.
alter table public.leads enable row level security;
revoke all on public.leads from anon, authenticated;
grant select, insert, update, delete on public.leads to service_role;
