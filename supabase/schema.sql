-- Run this whole file in Supabase SQL Editor.
-- Admin users are added manually by the project owner; there is no public signup.

create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.site_posts (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('announcement','event','gallery')),
  title text not null check (char_length(title) between 1 and 120),
  body text not null default '' check (char_length(body) <= 2000),
  image_url text,
  published boolean not null default true,
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
alter table public.site_posts enable row level security;

-- A signed-in user can only read their own admin membership.
create policy "admin can read own membership"
on public.admin_users for select to authenticated
using (user_id = auth.uid());

-- Public visitors can read published posts only.
create policy "public reads published posts"
on public.site_posts for select to anon, authenticated
using (published = true);

-- Admins can read all posts.
create policy "admins read all posts"
on public.site_posts for select to authenticated
using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

create policy "admins insert posts"
on public.site_posts for insert to authenticated
with check (
  created_by = auth.uid()
  and exists (select 1 from public.admin_users a where a.user_id = auth.uid())
);

create policy "admins update posts"
on public.site_posts for update to authenticated
using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()))
with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

create policy "admins delete posts"
on public.site_posts for delete to authenticated
using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

-- Public image bucket: public can view published media URLs; only admins can upload/delete.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-media', 'site-media', true, 8388608, array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do nothing;

create policy "public can view site media"
on storage.objects for select to anon, authenticated
using (bucket_id = 'site-media');

create policy "admins upload site media"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'site-media'
  and exists (select 1 from public.admin_users a where a.user_id = auth.uid())
);

create policy "admins update site media"
on storage.objects for update to authenticated
using (
  bucket_id = 'site-media'
  and exists (select 1 from public.admin_users a where a.user_id = auth.uid())
)
with check (
  bucket_id = 'site-media'
  and exists (select 1 from public.admin_users a where a.user_id = auth.uid())
);

create policy "admins delete site media"
on storage.objects for delete to authenticated
using (
  bucket_id = 'site-media'
  and exists (select 1 from public.admin_users a where a.user_id = auth.uid())
);
