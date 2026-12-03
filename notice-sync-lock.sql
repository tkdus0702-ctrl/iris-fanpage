begin;
create table if not exists public.iris_notice_sync_lock (
  id integer primary key check (id = 1),
  owner_token uuid not null,
  expires_at timestamptz not null
);
alter table public.iris_notice_sync_lock enable row level security;
revoke all on public.iris_notice_sync_lock from public, anon, authenticated;
grant select, insert, update, delete on public.iris_notice_sync_lock to service_role;

create or replace function public.iris_claim_notice_sync(p_token uuid)
returns boolean language plpgsql security invoker set search_path = '' as $$
declare acquired uuid;
begin
  insert into public.iris_notice_sync_lock as l (id, owner_token, expires_at)
  values (1, p_token, clock_timestamp() + interval '3 minutes')
  on conflict (id) do update set owner_token = excluded.owner_token,
    expires_at = clock_timestamp() + interval '3 minutes'
  where l.expires_at <= clock_timestamp()
  returning owner_token into acquired;
  return acquired is not null;
end;
$$;
create or replace function public.iris_release_notice_sync(p_token uuid)
returns void language sql security invoker set search_path = '' as $$
  delete from public.iris_notice_sync_lock where id = 1 and owner_token = p_token;
$$;
revoke all on function public.iris_claim_notice_sync(uuid), public.iris_release_notice_sync(uuid) from public, anon, authenticated;
grant execute on function public.iris_claim_notice_sync(uuid), public.iris_release_notice_sync(uuid) to service_role;
commit;
