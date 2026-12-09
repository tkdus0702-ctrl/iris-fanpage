create table if not exists public.iris_doku_scores (
 id uuid primary key,
 nickname text not null check (char_length(nickname) between 1 and 12),
 difficulty text not null check (difficulty in ('intro','easy','normal','hard','expert','master')),
 elapsed_ms integer not null check (elapsed_ms > 0),
 created_at timestamptz not null default now()
);
create index if not exists iris_doku_rank_idx on public.iris_doku_scores(difficulty,elapsed_ms,created_at,id);
alter table public.iris_doku_scores enable row level security;
revoke all on public.iris_doku_scores from anon, authenticated;
grant select,insert,delete on public.iris_doku_scores to service_role;
