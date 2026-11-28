-- LeisureLink starter database schema
create extension if not exists pgcrypto;

create table if not exists public.activities (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  location text not null,
  price numeric(10,2) not null default 0,
  image_url text,
  description text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  activity_id uuid not null references public.activities(id) on delete cascade,
  quantity integer not null default 1 check (quantity > 0),
  status text not null default 'pending' check (status in ('pending','confirmed','cancelled','paid')),
  created_at timestamptz not null default now()
);

alter table public.activities enable row level security;
alter table public.bookings enable row level security;

create policy "Anyone can view active activities"
on public.activities for select using (is_active = true);

create policy "Users can view their own bookings"
on public.bookings for select using (auth.uid() = user_id);

create policy "Users can create their own bookings"
on public.bookings for insert with check (auth.uid() = user_id);

-- Demo activities
insert into public.activities (title, category, location, price, image_url, description) values
('The Midnight Cinema','Movies','Kuala Lumpur',18,'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1000&q=85','Catch the latest films and make your movie night memorable.'),
('Live Music Weekend','Events','Kuala Lumpur',65,'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=85','Discover live music, new artists and unforgettable moments.'),
('Book & Brew','Books','Petaling Jaya',12,'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1000&q=85','Explore a cosy bookstore and find your next favourite read.'),
('Escape the Room','Games','Kuala Lumpur',45,'https://images.unsplash.com/photo-1511512570210-1d8e6b3a9e5a?auto=format&fit=crop&w=1000&q=85','Solve clues together in an immersive escape-room experience.'),
('Creative Pottery','Workshops','Shah Alam',80,'https://images.unsplash.com/photo-1565193298595-6e2c4b4a6a3d?auto=format&fit=crop&w=1000&q=85','Try something new and create pottery.'),
('Indoor Adventure','Attractions','Subang Jaya',35,'https://images.unsplash.com/photo-1533174074596-0388b7a5e9a2?auto=format&fit=crop&w=1000&q=85','A fun day out with activities for friends and family.')
on conflict do nothing;
