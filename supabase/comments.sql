create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  author_email text,
  content text not null,
  created_at timestamptz not null default now()
);

alter table public.comments enable row level security;

create policy "Anyone can read comments"
on public.comments
for select
using (true);

create policy "Authenticated users can create their own comments"
on public.comments
for insert
to authenticated
with check (auth.uid() = user_id);

create policy "Comment owners can update their comments"
on public.comments
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Comment owners can delete their comments"
on public.comments
for delete
to authenticated
using (auth.uid() = user_id);

create index if not exists comments_post_id_created_at_idx on public.comments (post_id, created_at);
create index if not exists comments_user_id_idx on public.comments (user_id);
