begin;
create table public.portfolio_stats (
  id integer primary key check (id = 1),
  ongoing integer not null default 0 check (ongoing between 0 and 999999),
  completed integer not null default 0 check (completed between 0 and 999999),
  clients integer not null default 0 check (clients between 0 and 999999),
  years integer not null default 0 check (years between 0 and 999999)
);
insert into public.portfolio_stats (id) values (1);

create or replace function public.is_portfolio_admin() returns boolean
language sql stable security invoker set search_path = ''
as $$
  select auth.uid() = '6ec3455e-c2a8-4109-a0c2-162839eab5ad'::uuid;
$$;
revoke all on function public.is_portfolio_admin() from public, anon;
grant execute on function public.is_portfolio_admin() to authenticated;

alter table public.portfolio_stats enable row level security;
revoke all on public.portfolio_stats from public, anon, authenticated;
grant select on public.portfolio_stats to anon, authenticated;
grant update (ongoing, completed, clients, years) on public.portfolio_stats to authenticated;
create policy public_counts on public.portfolio_stats for select
  to anon, authenticated using (true);
create policy owner_updates on public.portfolio_stats for update
  to authenticated using ((select public.is_portfolio_admin()))
  with check ((select public.is_portfolio_admin()));
commit;
