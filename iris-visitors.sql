-- Run in the IRIS Supabase project only.
create table if not exists public.iris_visit_events (
  id bigint generated always as identity primary key,
  visitor_key text not null check (visitor_key ~ '^[a-f0-9]{64}$'),
  page_path text not null,
  visited_at timestamptz not null default now(),
  bucket bigint not null,
  unique(visitor_key,page_path,bucket)
);
create index if not exists iris_visit_time_idx on public.iris_visit_events(visited_at);
alter table public.iris_visit_events enable row level security;
revoke all on public.iris_visit_events from public, anon, authenticated;
grant select, insert, delete on public.iris_visit_events to service_role;
grant usage, select on sequence public.iris_visit_events_id_seq to service_role;

create or replace function public.iris_record_visit(p_key text,p_path text)
returns void language plpgsql security invoker set search_path = '' as $$
begin
  delete from public.iris_visit_events where visited_at < now() - interval '30 days';
  insert into public.iris_visit_events(visitor_key,page_path,bucket)
  values(p_key,p_path,floor(extract(epoch from now())/10)::bigint)
  on conflict (visitor_key,page_path,bucket) do nothing;
end; $$;
revoke all on function public.iris_record_visit(text,text) from public,anon,authenticated;
grant execute on function public.iris_record_visit(text,text) to service_role;

create or replace function public.iris_visit_report()
returns jsonb language sql stable security invoker set search_path = '' as $$
with e as (
 select *,lag(visited_at) over(partition by visitor_key order by visited_at,id) as previous
 from public.iris_visit_events where visited_at >= now()-interval '30 days'
), visits as (
 select visitor_key,count(*) as views,count(*) filter(where previous is null or visited_at-previous>=interval '30 minutes') as sessions,
 min(visited_at) as first_seen,max(visited_at) as last_seen from e group by visitor_key
), pages as (select page_path,count(*) as views from e group by page_path),
daily as (select (visited_at at time zone 'Asia/Seoul')::date as day,count(*) as views,count(distinct visitor_key) as visitors from e group by 1)
select jsonb_build_object(
 'visitors', (select count(*) from visits),
 'views',(select count(*) from e),
 'todayVisitors',(select count(distinct visitor_key) from e where (visited_at at time zone 'Asia/Seoul')::date=(now() at time zone 'Asia/Seoul')::date),
 'recentVisitors',(select count(distinct visitor_key) from e where visited_at>=now()-interval '5 minutes'),
 'people',coalesce((select jsonb_agg(to_jsonb(v)) from (select left(visitor_key,16) as visitor,views,sessions,first_seen,last_seen from visits order by last_seen desc limit 200) v),'[]'::jsonb),
 'events',coalesce((select jsonb_agg(to_jsonb(v)) from (select left(visitor_key,16) as visitor,page_path,visited_at from e order by visited_at desc,id desc limit 200) v),'[]'::jsonb),
 'pages',coalesce((select jsonb_agg(to_jsonb(v)) from (select * from pages order by views desc) v),'[]'::jsonb),
 'daily',coalesce((select jsonb_agg(to_jsonb(v)) from (select * from daily order by day) v),'[]'::jsonb)
); $$;
revoke all on function public.iris_visit_report() from public,anon,authenticated;
grant execute on function public.iris_visit_report() to service_role;
