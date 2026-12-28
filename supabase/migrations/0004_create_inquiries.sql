-- Messages customers send from the website
create type public.inquiry_status as enum ('new', 'replied', 'closed');

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  item_id uuid references public.items (id) on delete set null,
  name text not null check (char_length(name) between 1 and 100),
  email text check (email is null or char_length(email) <= 200),
  phone text check (phone is null or char_length(phone) <= 40),
  message text not null check (char_length(message) between 1 and 2000),
  status public.inquiry_status not null default 'new',
  created_at timestamptz not null default now(),
  constraint inquiries_contact_check check (email is not null or phone is not null)
);

create index inquiries_status_created_idx
  on public.inquiries (status, created_at desc);

alter table public.inquiries enable row level security;

-- Anyone can send a message, but only as "new"
create policy "Anyone can send an inquiry"
  on public.inquiries for insert
  to anon, authenticated
  with check (status = 'new');

-- Only staff can read and update messages
create policy "Staff can read inquiries"
  on public.inquiries for select
  to authenticated
  using (public.is_staff());

create policy "Staff can update inquiries"
  on public.inquiries for update
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- Only the owner can delete messages
create policy "Owner can delete inquiries"
  on public.inquiries for delete
  to authenticated
  using (public.is_owner());