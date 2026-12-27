-- Store the Cloudinary id of each photo (needed to delete it from Cloudinary)
alter table public.item_images add column public_id text;