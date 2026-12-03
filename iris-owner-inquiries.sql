begin;
create table if not exists public.iris_inquiries (
 id uuid primary key default gen_random_uuid(),
 receipt_hash text not null unique check (receipt_hash ~ '^[a-f0-9]{64}$'),
 category text not null check(category in ('error','suggest','game','other')),
 nickname text not null default '' check(char_length(nickname)<=30),
 message text not null check(char_length(message) between 1 and 1000),
 status text not null default 'pending' check(status in ('pending','reviewing','done')),
 reply text not null default '' check(char_length(reply)<=3000),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index if not exists iris_inquiries_created_idx on public.iris_inquiries(created_at desc,id desc);
alter table public.iris_inquiries enable row level security;
revoke all on public.iris_inquiries from public,anon,authenticated;
grant select,insert,update,delete on public.iris_inquiries to service_role;
-- Preserve existing visit records and restrict direct DB access.
alter table public.iris_visit_events enable row level security;
revoke all on public.iris_visit_events from public,anon,authenticated;
revoke all on function public.iris_visit_report() from public,anon,authenticated;
grant execute on function public.iris_visit_report() to service_role;
create table if not exists public.iris_owner_limits (
 ip_key text primary key, attempts integer not null check(attempts between 1 and 20), expires_at timestamptz not null
);
alter table public.iris_owner_limits enable row level security;
revoke all on public.iris_owner_limits from public,anon,authenticated;
grant select,insert,update,delete on public.iris_owner_limits to service_role;
create or replace function public.iris_reserve_owner_request(p_key text)
returns boolean language plpgsql security invoker set search_path='' as $$
declare v_now timestamptz := clock_timestamp(); v_attempts integer;
begin
 delete from public.iris_owner_limits where expires_at <= v_now;
 insert into public.iris_owner_limits as l (ip_key,attempts,expires_at)
 values(p_key,1,v_now+interval '15 minutes')
 on conflict(ip_key) do update set attempts=case when l.expires_at<=v_now then 1 else l.attempts+1 end,
 expires_at=case when l.expires_at<=v_now or l.attempts=19 then v_now+interval '15 minutes' else l.expires_at end
 where l.expires_at<=v_now or l.attempts<20 returning attempts into v_attempts;
 return v_attempts is not null;
end; $$;
revoke all on function public.iris_reserve_owner_request(text) from public,anon,authenticated;
grant execute on function public.iris_reserve_owner_request(text) to service_role;
commit;
