-- Santa's Studio — Supabase Schema, Private Photo Bucket & Row Level Security
-- Admin UID: 13ad6577-80bd-4364-9bf4-0f414e9fb06a
-- Safe: creates tables/bucket/policies without dropping any existing data.

-- 1. TABLES
create table if not exists public.visitors (
  id uuid primary key,
  name text not null check (char_length(name) between 1 and 60),
  created_at timestamptz not null default now()
);

create table if not exists public.room_visits (
  id uuid primary key default gen_random_uuid(),
  visitor_id uuid not null references public.visitors(id) on delete cascade,
  room text not null check (char_length(room) between 1 and 60),
  created_at timestamptz not null default now()
);

create table if not exists public.wishes (
  id uuid primary key,
  visitor_id uuid not null references public.visitors(id) on delete cascade,
  message text not null check (char_length(message) between 1 and 500),
  created_at timestamptz not null default now()
);

create table if not exists public.wish_photos (
  id uuid primary key default gen_random_uuid(),
  wish_id uuid not null references public.wishes(id) on delete cascade,
  path text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  visitor_id uuid not null references public.visitors(id) on delete cascade,
  stars integer not null check (stars between 1 and 5),
  favourite_room text not null check (char_length(favourite_room) between 1 and 60),
  comment text check (comment is null or char_length(comment) <= 500),
  created_at timestamptz not null default now()
);

-- 2. PRIVATE STORAGE BUCKET (images only, max 3 MB)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'wish-photos',
  'wish-photos',
  false,
  3145728,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update
set public = false,
    file_size_limit = 3145728,
    allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

-- 3. ENABLE ROW LEVEL SECURITY (locks down all tables by default)
alter table public.visitors enable row level security;
alter table public.room_visits enable row level security;
alter table public.wishes enable row level security;
alter table public.wish_photos enable row level security;
alter table public.reviews enable row level security;

-- 4. VISITOR POLICIES (logged-out visitors can ONLY insert, never read/edit/delete)
create policy "anon_insert_visitors"
  on public.visitors for insert to anon
  with check (true);

create policy "anon_insert_room_visits"
  on public.room_visits for insert to anon
  with check (true);

create policy "anon_insert_wishes"
  on public.wishes for insert to anon
  with check (true);

create policy "anon_insert_wish_photos"
  on public.wish_photos for insert to anon
  with check (true);

create policy "anon_insert_reviews"
  on public.reviews for insert to anon
  with check (true);

-- 5. ADMIN POLICIES (only UID 13ad6577-80bd-4364-9bf4-0f414e9fb06a can read or delete)
create policy "admin_select_visitors"
  on public.visitors for select to authenticated
  using (auth.uid() = '13ad6577-80bd-4364-9bf4-0f414e9fb06a'::uuid);

create policy "admin_delete_visitors"
  on public.visitors for delete to authenticated
  using (auth.uid() = '13ad6577-80bd-4364-9bf4-0f414e9fb06a'::uuid);

create policy "admin_select_room_visits"
  on public.room_visits for select to authenticated
  using (auth.uid() = '13ad6577-80bd-4364-9bf4-0f414e9fb06a'::uuid);

create policy "admin_delete_room_visits"
  on public.room_visits for delete to authenticated
  using (auth.uid() = '13ad6577-80bd-4364-9bf4-0f414e9fb06a'::uuid);

create policy "admin_select_wishes"
  on public.wishes for select to authenticated
  using (auth.uid() = '13ad6577-80bd-4364-9bf4-0f414e9fb06a'::uuid);

create policy "admin_delete_wishes"
  on public.wishes for delete to authenticated
  using (auth.uid() = '13ad6577-80bd-4364-9bf4-0f414e9fb06a'::uuid);

create policy "admin_select_wish_photos"
  on public.wish_photos for select to authenticated
  using (auth.uid() = '13ad6577-80bd-4364-9bf4-0f414e9fb06a'::uuid);

create policy "admin_delete_wish_photos"
  on public.wish_photos for delete to authenticated
  using (auth.uid() = '13ad6577-80bd-4364-9bf4-0f414e9fb06a'::uuid);

create policy "admin_select_reviews"
  on public.reviews for select to authenticated
  using (auth.uid() = '13ad6577-80bd-4364-9bf4-0f414e9fb06a'::uuid);

create policy "admin_delete_reviews"
  on public.reviews for delete to authenticated
  using (auth.uid() = '13ad6577-80bd-4364-9bf4-0f414e9fb06a'::uuid);

-- 6. STORAGE BUCKET POLICIES (wish-photos)
create policy "anon_upload_wish_photos"
  on storage.objects for insert to anon
  with check (bucket_id = 'wish-photos');

create policy "admin_read_wish_photos"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'wish-photos'
    and auth.uid() = '13ad6577-80bd-4364-9bf4-0f414e9fb06a'::uuid
  );

create policy "admin_delete_wish_photos"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'wish-photos'
    and auth.uid() = '13ad6577-80bd-4364-9bf4-0f414e9fb06a'::uuid
  );

-- 7. EXPLICIT TABLE GRANTS (anon: insert only; authenticated: select & delete)
grant usage on schema public to anon, authenticated;
revoke all on public.visitors, public.room_visits, public.wishes, public.wish_photos, public.reviews from anon, authenticated;
grant insert on public.visitors, public.room_visits, public.wishes, public.wish_photos, public.reviews to anon;
grant select, delete on public.visitors, public.room_visits, public.wishes, public.wish_photos, public.reviews to authenticated;
