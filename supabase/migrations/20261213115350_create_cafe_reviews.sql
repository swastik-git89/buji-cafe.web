/*
# Create cafe_reviews table (single-tenant, no auth)

1. New Tables
- `cafe_reviews`
  - `id` (uuid, primary key)
  - `guest_name` (text, not null) - display name of the reviewer
  - `rating` (integer, 1-5, not null) - star rating
  - `comment` (text, not null) - the review text
  - `approved` (boolean, default false) - only approved reviews are shown publicly; the cafe approves new submissions
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `cafe_reviews`.
- Grant anon + authenticated SELECT on public columns and INSERT on guest-submitted columns only (no id/approved control).
- SELECT policy: anyone can read only approved reviews (single-tenant public content app, no sign-in).
- INSERT policy: anyone can submit a review; submitted reviews default to unapproved so nothing appears on the site until the cafe approves it.
3. Notes
- No seeded rows: the site must not invent customer reviews. The section shows a friendly empty state until real reviews are approved.
*/

CREATE TABLE IF NOT EXISTS cafe_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_name text NOT NULL,
  rating integer NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment text NOT NULL,
  approved boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE cafe_reviews ENABLE ROW LEVEL SECURITY;

GRANT SELECT (id, guest_name, rating, comment, created_at) ON cafe_reviews TO anon, authenticated;
GRANT INSERT (guest_name, rating, comment) ON cafe_reviews TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can read approved reviews" ON cafe_reviews;
CREATE POLICY "Anyone can read approved reviews"
ON cafe_reviews FOR SELECT
TO anon, authenticated
USING (approved = true);

DROP POLICY IF EXISTS "Anyone can submit a review" ON cafe_reviews;
CREATE POLICY "Anyone can submit a review"
ON cafe_reviews FOR INSERT
TO anon, authenticated
WITH CHECK (true);