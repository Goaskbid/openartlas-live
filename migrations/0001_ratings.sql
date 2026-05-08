CREATE TABLE IF NOT EXISTS venue_ratings (
  venue_id TEXT NOT NULL,
  fingerprint TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (venue_id, fingerprint)
);
CREATE INDEX IF NOT EXISTS idx_venue_ratings_venue ON venue_ratings (venue_id);
