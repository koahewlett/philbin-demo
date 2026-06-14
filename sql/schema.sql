create extension if not exists pgcrypto;

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  short_description text,
  price integer not null check (price >= 0),
  compare_at_price integer,
  category text not null,
  pet_type text not null,
  image_url text,
  gallery_urls text[],
  sku text unique,
  stock_quantity integer default 0,
  is_featured boolean default false,
  is_active boolean default true,
  ingredients text,
  safety_notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  customer_email text not null,
  customer_name text not null,
  shipping_address jsonb not null,
  subtotal integer not null,
  shipping integer default 0,
  tax integer default 0,
  total integer not null,
  status text default 'pending',
  stripe_checkout_session_id text,
  stripe_payment_intent_id text,
  created_at timestamptz default now()
);

create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references orders(id) on delete cascade,
  product_id uuid references products(id),
  product_name text not null,
  quantity integer not null check (quantity > 0),
  unit_price integer not null,
  total_price integer not null,
  created_at timestamptz default now()
);

create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message text not null,
  created_at timestamptz default now()
);

create table if not exists newsletter_signups (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz default now()
);

create or replace function set_updated_at() returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists products_set_updated_at on products;
create trigger products_set_updated_at before update on products for each row execute function set_updated_at();

alter table products enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table contact_messages enable row level security;
alter table newsletter_signups enable row level security;

drop policy if exists "Public can read active products" on products;
create policy "Public can read active products" on products for select using (is_active = true);

drop policy if exists "Public can insert contact messages" on contact_messages;
create policy "Public can insert contact messages" on contact_messages for insert with check (true);

drop policy if exists "Public can insert newsletter signups" on newsletter_signups;
create policy "Public can insert newsletter signups" on newsletter_signups for insert with check (true);

-- Orders and order_items intentionally have no public read or insert policies.
-- Use SUPABASE_SERVICE_ROLE_KEY from server-side API routes for checkout/order operations.
