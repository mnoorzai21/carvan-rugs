-- Staff roles and write permissions

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  role text not null default 'staff' check (role in ('owner', 'staff')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Helper checks used by the policies below
create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles where id = (select auth.uid())
  );
$$;

create or replace function public.is_owner()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'owner'
  );
$$;

-- Profiles: each person sees their own; the owner sees everyone
create policy "Users can view own profile"
on public.profiles for select
to authenticated
using (id = (select auth.uid()));

create policy "Owner can view all profiles"
on public.profiles for select
to authenticated
using (public.is_owner());

-- Items: staff see everything (drafts too), add and edit; only the owner deletes
create policy "Staff can view all items"
on public.items for select
to authenticated
using (public.is_staff());

create policy "Staff can add items"
on public.items for insert
to authenticated
with check (public.is_staff());

create policy "Staff can update items"
on public.items for update
to authenticated
using (public.is_staff())
with check (public.is_staff());

create policy "Owner can delete items"
on public.items for delete
to authenticated
using (public.is_owner());

-- Item images: staff manage photos
create policy "Staff can view all images"
on public.item_images for select
to authenticated
using (public.is_staff());

create policy "Staff can add images"
on public.item_images for insert
to authenticated
with check (public.is_staff());

create policy "Staff can update images"
on public.item_images for update
to authenticated
using (public.is_staff())
with check (public.is_staff());

create policy "Staff can delete images"
on public.item_images for delete
to authenticated
using (public.is_staff());