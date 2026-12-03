create table if not exists public.iris_site_settings (
 id text primary key check (id = 'main'),
 value jsonb not null default '{}'::jsonb,
 updated_at timestamptz not null default now()
);
alter table public.iris_site_settings enable row level security;
revoke all on public.iris_site_settings from anon, authenticated;
grant select, insert, update, delete on public.iris_site_settings to service_role;
