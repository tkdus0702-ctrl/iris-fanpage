create table if not exists public.iris_pang_scores (
 id uuid primary key,
 nickname text not null check (char_length(nickname) between 1 and 12),
 score integer not null check (score between 100 and 10000000),
 cleared integer not null check (cleared between 0 and 10),
 peak_combo integer not null check (peak_combo between 1 and 100),
 created_at timestamptz not null default now()
);
create index if not exists iris_pang_scores_rank_idx on public.iris_pang_scores(score desc, created_at asc, id asc);
alter table public.iris_pang_scores enable row level security;
revoke all on public.iris_pang_scores from anon, authenticated;
grant select, insert, delete on public.iris_pang_scores to service_role;
