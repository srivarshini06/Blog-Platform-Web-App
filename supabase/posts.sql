create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  content text not null,
  image_url text,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.posts enable row level security;

create policy "Anyone can read posts"
on public.posts
for select
using (true);

create policy "Authenticated users can create their own posts"
on public.posts
for insert
to authenticated
with check (auth.uid() = user_id);

create policy "Post owners can update their posts"
on public.posts
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Post owners can delete their posts"
on public.posts
for delete
to authenticated
using (auth.uid() = user_id);

create index if not exists posts_created_at_idx on public.posts (created_at desc);
create index if not exists posts_user_id_idx on public.posts (user_id);
