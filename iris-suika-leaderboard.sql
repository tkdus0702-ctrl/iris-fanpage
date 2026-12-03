create table if not exists public.iris_suika_scores (
  id uuid primary key,
  nickname text not null check (char_length(nickname) between 1 and 12),
  score integer not null check (score between 1 and 1000000),
  max_level integer not null check (max_level between 1 and 11),
  created_at timestamptz not null default now()
);
create index if not exists iris_suika_scores_rank_idx on public.iris_suika_scores(score desc, created_at asc, id asc);
alter table public.iris_suika_scores enable row level security;
revoke all on public.iris_suika_scores from anon, authenticated;
grant select, insert, delete on public.iris_suika_scores to service_role;
