create table if not exists public.iris_stairs_scores (
 id uuid primary key,
 nickname text not null check (char_length(nickname) between 1 and 12),
 score integer not null check (score between 1 and 100000),
 character text not null check (character in ('ira','sangchu','seon','rubit','sebek')),
 created_at timestamptz not null default now()
);
create index if not exists iris_stairs_scores_rank on public.iris_stairs_scores (score desc, created_at asc, id asc);
alter table public.iris_stairs_scores enable row level security;
revoke all on public.iris_stairs_scores from anon, authenticated;
grant select, insert, delete on public.iris_stairs_scores to service_role;
