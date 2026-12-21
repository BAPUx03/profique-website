-- Run once in the Supabase SQL editor.
-- A free Supabase project is paused after about a week without use. Once a day the site
-- (/api/keep-alive, started by Vercel Cron) writes the time into this one row, so the
-- database is always in use and is never paused. It holds no leads and nothing private.

create table if not exists public.heartbeat (
  id int primary key default 1 check (id = 1),
  beat_at timestamptz not null default now(),
  beats bigint not null default 0
);

alter table public.heartbeat enable row level security;
-- No policies: only the site's secret key may touch it.
grant select, insert, update on public.heartbeat to service_role;

insert into public.heartbeat (id) values (1) on conflict (id) do nothing;
