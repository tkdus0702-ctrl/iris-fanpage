-- Optional scheduled deletion even when there is no traffic.
-- Enable pg_cron in Supabase if needed, then run this file.
create extension if not exists pg_cron;
select cron.schedule('iris-visitor-retention','17 3 * * *',
  $$delete from public.iris_visit_events where visited_at < now() - interval '30 days'$$);
