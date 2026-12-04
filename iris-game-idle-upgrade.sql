begin;
alter table public.iris_sliding_scores drop constraint if exists iris_sliding_scores_image_check;
alter table public.iris_sliding_scores add constraint iris_sliding_scores_image_check check (image in ('ira','sangchu','seon','rubit','sebek','IRIS','Iris_logo','ira_idle','sangchu_idle','seon_idle','rubit_idle','sebek_idle'));
commit;
