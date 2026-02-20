/*
  # Create Medicinal Plants Table

  1. New Tables
    - `plants`
      - `id` (uuid, primary key) - Unique identifier for each plant
      - `name` (text) - Common name of the plant
      - `scientific_name` (text) - Scientific/botanical name
      - `description` (text) - Detailed description of the plant
      - `medicinal_uses` (text) - Medicinal properties and uses
      - `habitat` (text) - Natural habitat and growing conditions
      - `image_url` (text) - URL to plant image
      - `created_at` (timestamptz) - Timestamp of record creation
  
  2. Security
    - Enable RLS on `plants` table
    - Add policy for public read access (educational platform)
    - Add policy for authenticated insert/update (for future admin features)
*/

CREATE TABLE IF NOT EXISTS plants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  scientific_name text NOT NULL,
  description text NOT NULL,
  medicinal_uses text NOT NULL,
  habitat text NOT NULL,
  image_url text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE plants ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view plants"
  ON plants FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert plants"
  ON plants FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update plants"
  ON plants FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete plants"
  ON plants FOR DELETE
  TO authenticated
  USING (true);