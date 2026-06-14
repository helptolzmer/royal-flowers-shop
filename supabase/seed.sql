-- Royal Flowers Shop - domyślne kategorie
-- Wykonaj po schema.sql w Supabase SQL Editor

insert into categories (name, slug, size_class) values
  ('Bukiety', 'bukiety', 'small'),
  ('Flowerbox', 'flowerbox', 'small'),
  ('Wiązanki okolicznościowe', 'wiazanki', 'small'),
  ('Dekoracje', 'dekoracje', 'small'),
  ('Ozdobki i akcesoria', 'ozdobki', 'small'),
  ('Donice i osłonki', 'donnice', 'large'),
  ('Duże kwiaty doniczkowe', 'kwiaty-duze', 'large'),
  ('Wieńce', 'wienze', 'large')
on conflict (slug) do nothing;
