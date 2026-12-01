-- BENO_SL : inscriptions aux activités / clubs (tables préfixées beno_ dans le projet Supabase partagé)
-- Ajouter un admin : insert into public.beno_admins (user_id) select id from auth.users where email = '...';
-- À exécuter une fois dans Supabase (SQL Editor).

create table if not exists public.beno_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.beno_inscriptions (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  type       text not null check (type in ('evenement', 'club')),
  activite   text not null check (char_length(activite) between 1 and 200),
  prenom     text not null check (char_length(prenom) between 1 and 80),
  nom        text not null check (char_length(nom) between 1 and 80),
  email      text not null check (char_length(email) between 3 and 200),
  telephone  text check (char_length(telephone) <= 40),
  filiere    text check (char_length(filiere) <= 120),
  niveau     text check (char_length(niveau) <= 40),
  message    text check (char_length(message) <= 2000)
);

create index if not exists beno_inscriptions_activite_idx on public.beno_inscriptions (activite, created_at desc);

create or replace function public.beno_is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.beno_admins where user_id = auth.uid());
$$;

alter table public.beno_admins enable row level security;
alter table public.beno_inscriptions enable row level security;

drop policy if exists "beno_admins_self_read" on public.beno_admins;
create policy "beno_admins_self_read" on public.beno_admins
  for select to authenticated using (user_id = auth.uid());

drop policy if exists "beno_inscriptions_public_insert" on public.beno_inscriptions;
create policy "beno_inscriptions_public_insert" on public.beno_inscriptions
  for insert to anon, authenticated with check (true);

drop policy if exists "beno_inscriptions_admin_read" on public.beno_inscriptions;
create policy "beno_inscriptions_admin_read" on public.beno_inscriptions
  for select to authenticated using (public.beno_is_admin());

drop policy if exists "beno_inscriptions_admin_delete" on public.beno_inscriptions;
create policy "beno_inscriptions_admin_delete" on public.beno_inscriptions
  for delete to authenticated using (public.beno_is_admin());

revoke all on public.beno_inscriptions from anon, authenticated;
grant insert on public.beno_inscriptions to anon, authenticated;
grant select, delete on public.beno_inscriptions to authenticated;
revoke all on public.beno_admins from anon, authenticated;
grant select on public.beno_admins to authenticated;
