create table if not exists public.iris_sliding_scores (
 id uuid primary key,
 nickname text not null check (char_length(nickname) between 1 and 12),
 difficulty text not null check (difficulty in ('easy','normal','hard')),
 moves integer not null check (moves between 20 and 5000 and moves >= case difficulty when 'easy' then 20 when 'normal' then 30 else 40 end),
 elapsed_ms integer not null check (elapsed_ms between 1 and 86400000),
 image text not null check (image in ('ira','sangchu','seon','rubit','sebek','IRIS','Iris_logo')),
 created_at timestamptz not null default now()
);
create index if not exists iris_sliding_rank_idx on public.iris_sliding_scores(difficulty,moves,elapsed_ms,created_at,id);
alter table public.iris_sliding_scores enable row level security;
revoke all on public.iris_sliding_scores from anon, authenticated;
grant select,insert,delete on public.iris_sliding_scores to service_role;
