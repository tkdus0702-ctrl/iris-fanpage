create table if not exists public.iris_notices (
 id text primary key, source text not null check(source in ('soop','cafe','manual')), platform text not null check(platform in ('soop','cafe')), member text not null, board text not null, title text not null, url text not null, published_at timestamptz not null, source_pinned boolean not null default false, restricted boolean not null default false, hidden boolean not null default false, pin_override boolean, title_override text, member_override text
);
create table if not exists public.iris_notice_sync (
 source_key text primary key, checked_at timestamptz not null default now(), error text
);
alter table public.iris_notices enable row level security;
alter table public.iris_notice_sync enable row level security;
revoke all on public.iris_notices, public.iris_notice_sync from anon, authenticated;
grant select, insert, update, delete on public.iris_notices, public.iris_notice_sync to service_role;
create index if not exists iris_notices_date_idx on public.iris_notices(published_at desc);
