-- =====================================================================
-- Tivuh Real Estate — Supabase schema
-- Run this in the Supabase SQL editor against a fresh project.
-- =====================================================================

-- Properties table
create table if not exists properties (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  price numeric not null,
  city text not null,
  neighborhood text,
  rooms numeric,
  floor integer,
  size_sqm numeric,
  property_type text check (property_type in ('דירה', 'בית פרטי', 'פנטהאוז', 'קוטג', 'גג', 'מסחרי')),
  status text default 'active' check (status in ('active', 'sold', 'pending')),
  is_featured boolean default false,
  images text[] default '{}'::text[],
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists properties_status_idx on properties (status);
create index if not exists properties_is_featured_idx on properties (is_featured);
create index if not exists properties_city_idx on properties (city);
create index if not exists properties_created_at_idx on properties (created_at desc);

-- Auto update updated_at
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists properties_set_updated_at on properties;
create trigger properties_set_updated_at
  before update on properties
  for each row execute function set_updated_at();

-- Agent bio table (single row, fixed id = 1)
create table if not exists agent_profile (
  id integer primary key default 1,
  name text not null,
  title text,
  bio text,
  phone text,
  email text,
  photo_url text,
  years_experience integer,
  deals_closed integer,
  license_number text,
  constraint agent_profile_single_row check (id = 1)
);

-- Seed a single empty row so the admin can edit it
insert into agent_profile (id, name)
values (1, 'שם הסוכן')
on conflict (id) do nothing;

-- Contact messages from the public contact form
create table if not exists contact_messages (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  phone text,
  email text,
  message text not null,
  is_read boolean default false,
  created_at timestamptz default now()
);

create index if not exists contact_messages_created_at_idx
  on contact_messages (created_at desc);
create index if not exists contact_messages_is_read_idx
  on contact_messages (is_read);

-- =====================================================================
-- Row Level Security
-- =====================================================================
alter table properties enable row level security;
alter table agent_profile enable row level security;
alter table contact_messages enable row level security;

-- Public read
drop policy if exists "Public read properties" on properties;
create policy "Public read properties" on properties
  for select using (true);

drop policy if exists "Public read agent" on agent_profile;
create policy "Public read agent" on agent_profile
  for select using (true);

-- Authenticated write (admin)
drop policy if exists "Admin insert properties" on properties;
create policy "Admin insert properties" on properties
  for insert to authenticated with check (true);

drop policy if exists "Admin update properties" on properties;
create policy "Admin update properties" on properties
  for update to authenticated using (true) with check (true);

drop policy if exists "Admin delete properties" on properties;
create policy "Admin delete properties" on properties
  for delete to authenticated using (true);

drop policy if exists "Admin update agent" on agent_profile;
create policy "Admin update agent" on agent_profile
  for update to authenticated using (true) with check (true);

drop policy if exists "Admin insert agent" on agent_profile;
create policy "Admin insert agent" on agent_profile
  for insert to authenticated with check (true);

-- Contact messages: anyone can submit, only admin can read/update/delete
drop policy if exists "Public insert messages" on contact_messages;
create policy "Public insert messages" on contact_messages
  for insert with check (true);

drop policy if exists "Admin read messages" on contact_messages;
create policy "Admin read messages" on contact_messages
  for select to authenticated using (true);

drop policy if exists "Admin update messages" on contact_messages;
create policy "Admin update messages" on contact_messages
  for update to authenticated using (true) with check (true);

drop policy if exists "Admin delete messages" on contact_messages;
create policy "Admin delete messages" on contact_messages
  for delete to authenticated using (true);

-- =====================================================================
-- Realtime
-- =====================================================================
alter publication supabase_realtime add table properties;
alter publication supabase_realtime add table agent_profile;

-- =====================================================================
-- Storage bucket for property images
-- Create bucket 'property-images' in the Supabase dashboard with public read,
-- then apply the policies below.
-- =====================================================================
-- insert into storage.buckets (id, name, public) values ('property-images', 'property-images', true)
--   on conflict (id) do nothing;

-- create policy "Public read property images"
--   on storage.objects for select
--   using (bucket_id = 'property-images');

-- create policy "Admin upload property images"
--   on storage.objects for insert to authenticated
--   with check (bucket_id = 'property-images');

-- create policy "Admin delete property images"
--   on storage.objects for delete to authenticated
--   using (bucket_id = 'property-images');
