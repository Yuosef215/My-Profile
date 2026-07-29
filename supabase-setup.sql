-- Run this once in your Supabase project → SQL Editor → New query → Run.
-- It creates the public "reviews" table used by the rating popup and the
-- "Visitor Ratings" section, with security rules that only allow:
--   - anyone to READ all reviews (so they show on the site for every visitor)
--   - anyone to INSERT a new review (so visitors can submit a rating)
--   - nobody (via the public API) to UPDATE or DELETE existing reviews

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  rating smallint not null check (rating between 1 and 5),
  message text,
  created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;

create policy "Anyone can read reviews"
  on public.reviews for select
  using (true);

create policy "Anyone can submit a review"
  on public.reviews for insert
  with check (
    char_length(name) between 1 and 60
    and rating between 1 and 5
    and (message is null or char_length(message) <= 500)
  );

-- No update/delete policy is created on purpose, so the public anon key
-- can never edit or remove a review once it's submitted. Do moderation
-- (if you ever need it) from the Supabase dashboard using your own login,
-- not through the app.
