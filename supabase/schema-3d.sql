-- 3D판 전용 순위표. 2D 순위표(game_rankings)는 건드리지 않는다. 여러 번 실행해도 안전하다.
create table if not exists public.game3d_rankings (
  id bigint generated always as identity primary key,
  run_id text unique not null check (run_id ~ '^\d{10,20}$'),
  name text not null check (char_length(name) between 1 and 10),
  difficulty text not null check (difficulty in ('easy','normal','hard','endless')),
  wave integer not null check (wave between 1 and 100000),
  gold integer not null check (gold between 0 and 2147483647),
  lives integer not null check (lives between 0 and 20),
  kills integer not null check (kills between 0 and 2147483647),
  at bigint not null default (extract(epoch from clock_timestamp()) * 1000)::bigint,
  check (difficulty = 'endless' or (wave = 30 and lives >= 1))
);
create index if not exists game3d_rankings_order on public.game3d_rankings (difficulty, wave desc, gold desc, id);
alter table public.game3d_rankings enable row level security;
revoke all on public.game3d_rankings from anon, authenticated;
grant select, insert, delete on public.game3d_rankings to service_role;
grant usage, select on sequence public.game3d_rankings_id_seq to service_role;

-- 난이도마다 상위 10개. 일반은 wave가 모두 30이라 광물 순, 무제한은 도달 파도 순이 된다. 동점이면 먼저 오른 기록이 앞선다.
create or replace function public.list_game3d_ranks()
returns jsonb language sql stable security invoker set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('name',name,'difficulty',difficulty,'wave',wave,'gold',gold,'lives',lives,'kills',kills,'at',at) order by difficulty, wave desc, gold desc, id), '[]'::jsonb)
  from (select *, row_number() over (partition by difficulty order by wave desc, gold desc, id) as place from game3d_rankings) r where place <= 10;
$$;
create or replace function public.submit_game3d_rank(p_run_id text, p_name text, p_difficulty text, p_wave integer, p_gold integer, p_lives integer, p_kills integer)
returns jsonb language plpgsql security invoker set search_path = public as $$
declare accepted boolean;
begin
  perform pg_advisory_xact_lock(728194);
  insert into game3d_rankings(run_id,name,difficulty,wave,gold,lives,kills) values(p_run_id,btrim(p_name),p_difficulty,p_wave,p_gold,p_lives,p_kills) on conflict (run_id) do nothing;
  delete from game3d_rankings where difficulty = p_difficulty and id not in (select id from game3d_rankings where difficulty = p_difficulty order by wave desc, gold desc, id limit 10);
  select exists(select 1 from game3d_rankings where run_id = p_run_id) into accepted;
  return jsonb_build_object('accepted', accepted, 'rows', list_game3d_ranks());
end;
$$;
revoke all on function public.list_game3d_ranks() from public, anon, authenticated;
revoke all on function public.submit_game3d_rank(text,text,text,integer,integer,integer,integer) from public, anon, authenticated;
grant execute on function public.list_game3d_ranks() to service_role;
grant execute on function public.submit_game3d_rank(text,text,text,integer,integer,integer,integer) to service_role;
