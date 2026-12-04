create table if not exists public.iris_tiles_scores (
 id uuid primary key,
 nickname text not null check (char_length(nickname) between 1 and 12),
 score integer not null check (score between 1 and 200),
 created_at timestamptz not null default now()
);
create index if not exists iris_tiles_scores_rank on public.iris_tiles_scores (score desc, created_at asc, id asc);
alter table public.iris_tiles_scores enable row level security;
revoke all on public.iris_tiles_scores from anon, authenticated;
grant select, insert, delete on public.iris_tiles_scores to service_role;
