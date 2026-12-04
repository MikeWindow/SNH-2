/*
# Create appointments table for Singla Nursing Home website

1. New Tables
- `appointments`: appointment requests submitted from the public
  "Book Appointment" form on the website.
  - `id` (uuid, primary key, auto-generated)
  - `full_name` (text, not null) — patient's name
  - `phone` (text, not null) — contact phone number
  - `doctor` (text, not null) — doctor the appointment is requested for
  - `preferred_date` (date, not null) — requested appointment date
  - `message` (text, nullable) — optional note from the patient
  - `created_at` (timestamptz, defaults to now)

2. Security
- Enable RLS on `appointments`.
- Grant INSERT and SELECT to `anon` and `authenticated` (public form, no sign-in).
- SELECT is restricted to service_role only (staff read requests; the public
  cannot list other people's appointment requests).
- INSERT policy for anon + authenticated so visitors can submit requests.

3. Notes
- This is a public, single-tenant form (no user accounts on this website).
- No personal data is exposed back to the public: only inserts are allowed.
*/

CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text NOT NULL,
  doctor text NOT NULL,
  preferred_date date NOT NULL,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON appointments TO anon, authenticated;
GRANT SELECT, INSERT ON appointments TO service_role;

DROP POLICY IF EXISTS "Anyone can submit an appointment request" ON appointments;
CREATE POLICY "Anyone can submit an appointment request"
ON appointments FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Public cannot read appointment requests" ON appointments;
CREATE POLICY "Public cannot read appointment requests"
ON appointments FOR SELECT
TO anon, authenticated
USING (false);
