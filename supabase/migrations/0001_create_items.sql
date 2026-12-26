-- Carvan Rugs & Jewelry: items (rugs + jewelry) and their photos

create type item_category as enum ('rug', 'jewelry');
create type item_status as enum ('draft', 'for_sale', 'on_hold', 'sold', 'archived');

create table public.items (
  id uuid primary key default gen_random_uuid(),
  sku text unique,
  category item_category not null,
  title text not null,
  description text,
  status item_status not null default 'draft',

  -- Pricing
  price numeric(10, 2),                       -- staff-only for jewelry
  show_price boolean not null default true,   -- false = "Call for price"
  sold_price numeric(10, 2),
  sold_at timestamptz,
  show_in_sold_gallery boolean not null default true,

  -- Rug details
  rug_style text,          -- Chobi, Ziegler, Kazak, Turkmen, Baluch...
  size_label text,         -- 8' x 10', Runner...
  width_cm numeric,
  length_cm numeric,
  age text,                -- New, Semi-antique, Antique
  material text,
  dyes text,
  colors text[] not null default '{}',

  -- Jewelry details
  jewelry_kind text check (jewelry_kind in ('loose_stone', 'piece')),
  jewelry_type text,       -- Ring, Necklace, Earrings...
  main_stone text,         -- Ruby, Emerald, Sapphire...
  carat numeric,
  weight_g numeric,
  size_or_length text,
  certificate_available boolean not null default false,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.item_images (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references public.items (id) on delete cascade,
  url text not null,
  position int not null default 0,
  alt_text text,
  created_at timestamptz not null default now()
);

create index items_category_status_idx on public.items (category, status);
create index item_images_item_id_idx on public.item_images (item_id, position);

-- Keep updated_at current on every change
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger items_set_updated_at
before update on public.items
for each row execute function public.set_updated_at();

-- Row Level Security: locked by default, opened rule by rule
alter table public.items enable row level security;
alter table public.item_images enable row level security;

-- Visitors can see items that are for sale, on hold, or sold (if shown in the gallery)
create policy "Public can view published items"
on public.items for select
to anon, authenticated
using (
  status in ('for_sale', 'on_hold')
  or (status = 'sold' and show_in_sold_gallery)
);

-- Visitors can see photos of items they're allowed to see
create policy "Public can view images of published items"
on public.item_images for select
to anon, authenticated
using (
  exists (
    select 1 from public.items i
    where i.id = item_images.item_id
      and (
        i.status in ('for_sale', 'on_hold')
        or (i.status = 'sold' and i.show_in_sold_gallery)
      )
  )
);

-- Staff write rules (add, edit, mark sold) come later with staff login.
