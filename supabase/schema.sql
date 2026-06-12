create extension if not exists "pgcrypto";

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price numeric(12,2) not null check (price >= 0),
  image_url text,
  category_id uuid references public.categories(id) on delete set null,
  stock integer not null default 0 check (stock >= 0),
  created_at timestamptz not null default now()
);

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  email text not null,
  phone text,
  address text,
  created_at timestamptz not null default now()
);

create table public.delivery_zones (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price numeric(12,2) not null check (price >= 0),
  estimated_time text not null,
  created_at timestamptz not null default now()
);

create type public.payment_status as enum ('Pendiente', 'Pagado', 'Rechazado');
create type public.order_status as enum ('Pendiente', 'Preparando pedido', 'Enviado', 'Entregado', 'Cancelado');

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  total numeric(12,2) not null check (total >= 0),
  delivery_address text not null,
  payment_status public.payment_status not null default 'Pendiente',
  order_status public.order_status not null default 'Pendiente',
  created_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  quantity integer not null check (quantity > 0),
  price numeric(12,2) not null check (price >= 0)
);

alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.users enable row level security;
alter table public.delivery_zones enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy "Public read categories" on public.categories for select using (true);
create policy "Public read products" on public.products for select using (true);
create policy "Public read delivery zones" on public.delivery_zones for select using (true);

create policy "Users read own profile" on public.users for select using (auth.uid() = id);
create policy "Users upsert own profile" on public.users for insert with check (auth.uid() = id);
create policy "Users update own profile" on public.users for update using (auth.uid() = id);

create policy "Users read own orders" on public.orders for select using (auth.uid() = user_id);
create policy "Users create own orders" on public.orders for insert with check (auth.uid() = user_id);
create policy "Users read own items" on public.order_items
  for select using (
    exists (
      select 1 from public.orders
      where orders.id = order_items.order_id
      and orders.user_id = auth.uid()
    )
  );
create policy "Users create own items" on public.order_items
  for insert with check (
    exists (
      select 1 from public.orders
      where orders.id = order_items.order_id
      and orders.user_id = auth.uid()
    )
  );

insert into public.categories (name) values
  ('Almacen'),
  ('Bebidas'),
  ('Limpieza'),
  ('Tecnologia'),
  ('Accesorios')
on conflict (name) do nothing;

insert into public.delivery_zones (name, price, estimated_time) values
  ('Zona Centro', 1000, '30 minutos'),
  ('Zona Norte', 1500, '60 minutos'),
  ('Zona Sur', 1300, '50 minutos');

-- Para administracion real, crear una tabla profiles/roles o custom claims
-- y agregar policies de insert/update/delete restringidas a usuarios admin.
