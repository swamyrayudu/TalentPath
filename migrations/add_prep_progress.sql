-- TCS NQT, Infosys and DSA sheet progress, one row per user and item.
-- Adds one new table. No existing table is changed.
CREATE TABLE IF NOT EXISTS prep_progress (
  user_id    text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  item_key   text NOT NULL,
  status     text NOT NULL CHECK (status IN ('solved', 'attempted')),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, item_key)
);

-- Only the app's own database login may read it, not Supabase's public API.
ALTER TABLE prep_progress ENABLE ROW LEVEL SECURITY;
