-- Sample data for development (not real inventory)

insert into public.items
  (sku, category, title, status, price, rug_style, size_label, age, material, dyes, colors)
values
  ('RUG-001', 'rug', 'Chobi Ziegler', 'for_sale', null, 'Chobi', '8'' x 10''', 'New', 'Hand-spun wool', 'Natural', '{beige}'),
  ('RUG-002', 'rug', 'Turkmen Bokhara', 'for_sale', null, 'Turkmen', '6'' x 9''', 'New', 'Wool', 'Natural', '{red}'),
  ('RUG-003', 'rug', 'Kazak', 'on_hold', null, 'Kazak', '5'' x 7''', 'Semi-antique', 'Wool', 'Natural', '{blue}');

insert into public.items
  (sku, category, title, status, show_price, jewelry_kind, jewelry_type, main_stone, certificate_available)
values
  ('JWL-001', 'jewelry', 'Silver Ruby Ring', 'for_sale', false, 'piece', 'Ring', 'Ruby', true);