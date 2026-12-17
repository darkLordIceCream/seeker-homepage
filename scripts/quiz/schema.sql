CREATE TABLE IF NOT EXISTS access_codes (digest TEXT PRIMARY KEY);
CREATE TABLE IF NOT EXISTS participants (
  id INTEGER PRIMARY KEY,
  session TEXT NOT NULL UNIQUE,
  invite TEXT UNIQUE,
  answers TEXT,
  scores TEXT,
  version TEXT,
  submitted INTEGER
);
CREATE TABLE IF NOT EXISTS matches (
  sender INTEGER REFERENCES participants(id) ON DELETE CASCADE,
  guest INTEGER REFERENCES participants(id) ON DELETE CASCADE,
  report TEXT NOT NULL,
  created INTEGER NOT NULL,
  PRIMARY KEY(sender,guest),
  CHECK(sender <> guest)
);
CREATE INDEX IF NOT EXISTS by_guest ON matches(guest);
