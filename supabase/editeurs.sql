-- BENO_SL : rôles admin (super / editeur), contenus partagés (actualités, membres) et photos.
-- À exécuter après schema.sql. Le premier super admin se définit à la main :
--   update public.beno_admins set role = 'super' where user_id = (select id from auth.users where email = '...');

alter table public.beno_admins add column if not exists role text not null default 'editeur';
alter table public.beno_admins add column if not exists email text;
alter table public.beno_admins add column if not exists cree_par_beno boolean not null default false;
do $$ begin
  alter table public.beno_admins add constraint beno_admins_role_check check (role in ('super', 'editeur'));
exception when duplicate_object then null; end $$;

create or replace function public.beno_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role from public.beno_admins where user_id = auth.uid();
$$;

create or replace function public.beno_is_super()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(public.beno_role() = 'super', false);
$$;

grant execute on function public.beno_role(), public.beno_is_super() to authenticated;

drop policy if exists "beno_admins_self_read" on public.beno_admins;
create policy "beno_admins_self_read" on public.beno_admins
  for select to authenticated using (user_id = auth.uid() or public.beno_is_super());

-- Inscrits : réservés au super admin
drop policy if exists "beno_inscriptions_admin_read" on public.beno_inscriptions;
create policy "beno_inscriptions_admin_read" on public.beno_inscriptions
  for select to authenticated using (public.beno_is_super());

drop policy if exists "beno_inscriptions_admin_delete" on public.beno_inscriptions;
create policy "beno_inscriptions_admin_delete" on public.beno_inscriptions
  for delete to authenticated using (public.beno_is_super());

-- Contenus publiés (un élément par ligne)
create table if not exists public.beno_contenus (
  kind       text not null check (kind in ('news', 'members')),
  id         bigint not null,
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid default auth.uid() references auth.users (id) on delete set null,
  primary key (kind, id)
);

alter table public.beno_contenus enable row level security;

drop policy if exists "beno_contenus_public_read" on public.beno_contenus;
create policy "beno_contenus_public_read" on public.beno_contenus
  for select to anon, authenticated using (true);

drop policy if exists "beno_contenus_admin_write" on public.beno_contenus;
create policy "beno_contenus_admin_write" on public.beno_contenus
  for all to authenticated using (public.beno_is_admin()) with check (public.beno_is_admin());

revoke all on public.beno_contenus from anon, authenticated;
grant select on public.beno_contenus to anon, authenticated;
grant insert, update, delete on public.beno_contenus to authenticated;

-- Photos (bucket public, écriture admin)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('beno-photos', 'beno-photos', true, 3145728, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

drop policy if exists "beno_photos_admin_select" on storage.objects;
create policy "beno_photos_admin_select" on storage.objects
  for select to authenticated using (bucket_id = 'beno-photos' and public.beno_is_admin());

drop policy if exists "beno_photos_admin_insert" on storage.objects;
create policy "beno_photos_admin_insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'beno-photos' and public.beno_is_admin());

drop policy if exists "beno_photos_admin_update" on storage.objects;
create policy "beno_photos_admin_update" on storage.objects
  for update to authenticated using (bucket_id = 'beno-photos' and public.beno_is_admin());

drop policy if exists "beno_photos_admin_delete" on storage.objects;
create policy "beno_photos_admin_delete" on storage.objects
  for delete to authenticated using (bucket_id = 'beno-photos' and public.beno_is_admin());
