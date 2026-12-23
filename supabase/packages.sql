begin;
create table if not exists public.portfolio_packages (
  id text primary key check (id in ('basic','standard','premium')),
  name text not null check (length(trim(name)) between 1 and 60),
  price integer not null check (price between 0 and 99999999),
  description text not null check (length(trim(description)) between 1 and 400),
  timeline text not null check (length(trim(timeline)) between 1 and 80),
  features text[] not null check (cardinality(features) between 1 and 30)
);
alter table public.portfolio_packages enable row level security;
revoke all on public.portfolio_packages from public, anon, authenticated;
grant select on public.portfolio_packages to anon, authenticated;
grant update (name, price, description, timeline, features) on public.portfolio_packages to authenticated;
drop policy if exists read_packages on public.portfolio_packages;
create policy read_packages on public.portfolio_packages for select to anon, authenticated using (true);
drop policy if exists edit_packages on public.portfolio_packages;
create policy edit_packages on public.portfolio_packages for update to authenticated
  using ((select public.is_portfolio_admin())) with check ((select public.is_portfolio_admin()));

insert into public.portfolio_packages
select * from jsonb_populate_recordset(null::public.portfolio_packages, $seed$
[
  {
    "id": "basic",
    "name": "Basic",
    "price": 3999,
    "description": "Simple but premium-looking scrolling website that converts visitors",
    "timeline": "2–4 days",
    "features": [
      "1-page scrolling website (parallax)",
      "Mobile responsive design",
      "Basic UI/UX design",
      "Contact form & WhatsApp",
      "Fast loading & Basic SEO"
    ]
  },
  {
    "id": "standard",
    "name": "Standard",
    "price": 9999,
    "description": "Modern business website with smooth animations and professional branding",
    "timeline": "5–8 days",
    "features": [
      "4–6 Pages Multi-page site",
      "Advanced parallax sections",
      "Custom design & Animations",
      "Lead capture & Google Maps",
      "On-page SEO & Speed optimization",
      "Bonus: Free 1 revision round"
    ]
  },
  {
    "id": "premium",
    "name": "Premium",
    "price": 19999,
    "description": "Advanced and dynamic website with custom features and support",
    "timeline": "10–20 days",
    "features": [
      "Fully Dynamic Website (CMS)",
      "User-friendly Admin Panel",
      "Advanced interactive animations",
      "API integrations & Security",
      "Hosting & Deployment support",
      "Bonus: 1 month support & updates"
    ]
  }
]
$seed$)
on conflict (id) do nothing;
commit;
