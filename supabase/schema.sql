-- Royal Flowers Shop - schema bazy danych
-- Wykonaj w Supabase SQL Editor (Database > SQL Editor > New query)

create extension if not exists pgcrypto;

-- ============================================================
-- Tabela: categories
-- ============================================================
create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  size_class text not null check (size_class in ('small', 'large'))
);

-- ============================================================
-- Tabela: products
-- ============================================================
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  price numeric(10, 2) not null,
  category_id uuid references categories(id) on delete set null,
  images text[] default '{}',
  size_class text not null check (size_class in ('small', 'large')),
  stock integer default 0,
  is_active boolean default true,
  created_at timestamptz default now()
);

create index if not exists products_category_id_idx on products(category_id);
create index if not exists products_is_active_idx on products(is_active);

-- ============================================================
-- Tabela: orders
-- ============================================================
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique,
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  delivery_method text not null check (delivery_method in ('inpost', 'dpd', 'dhl', 'personal')),
  delivery_address jsonb,
  items jsonb not null,
  subtotal numeric(10, 2) not null,
  delivery_cost numeric(10, 2) not null,
  total numeric(10, 2) not null,
  notes text,
  status text not null default 'new' check (status in ('new', 'confirmed', 'in_progress', 'sent', 'done', 'cancelled')),
  payment_status text not null default 'pending' check (payment_status in ('pending', 'paid')),
  -- Numer listu przewozowego, ustawiany przy zmianie statusu na "sent"
  tracking_number text,
  created_at timestamptz default now()
);

create index if not exists orders_status_idx on orders(status);
create index if not exists orders_created_at_idx on orders(created_at desc);

-- ============================================================
-- Automatyczna numeracja zamówień: RF-YYYY-XXXX
-- ============================================================
create sequence if not exists order_number_seq;

create or replace function generate_order_number()
returns trigger as $$
begin
  if new.order_number is null then
    new.order_number := 'RF-' || to_char(now(), 'YYYY') || '-' || lpad(nextval('order_number_seq')::text, 4, '0');
  end if;
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_order_number on orders;
create trigger set_order_number
  before insert on orders
  for each row execute function generate_order_number();

-- ============================================================
-- Row Level Security
-- ============================================================
alter table categories enable row level security;
alter table products enable row level security;
alter table orders enable row level security;

-- Kategorie: czytanie publiczne, zapis tylko zalogowany admin
create policy "Categories are viewable by everyone"
  on categories for select
  using (true);

create policy "Authenticated users can manage categories"
  on categories for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Produkty: aktywne produkty widoczne dla wszystkich, admin widzi wszystko
create policy "Active products are viewable by everyone"
  on products for select
  using (is_active = true or auth.role() = 'authenticated');

create policy "Authenticated users can manage products"
  on products for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Zamówienia: każdy może złożyć zamówienie, tylko admin może je czytać/zmieniać
create policy "Anyone can create an order"
  on orders for insert
  with check (true);

create policy "Authenticated users can view orders"
  on orders for select
  using (auth.role() = 'authenticated');

create policy "Authenticated users can update orders"
  on orders for update
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- ============================================================
-- Supabase Storage: bucket na zdjęcia produktów
-- ============================================================
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy "Product images are publicly accessible"
  on storage.objects for select
  using (bucket_id = 'product-images');

create policy "Authenticated users can upload product images"
  on storage.objects for insert
  with check (bucket_id = 'product-images' and auth.role() = 'authenticated');

create policy "Authenticated users can update product images"
  on storage.objects for update
  using (bucket_id = 'product-images' and auth.role() = 'authenticated');

create policy "Authenticated users can delete product images"
  on storage.objects for delete
  using (bucket_id = 'product-images' and auth.role() = 'authenticated');
