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

-- Keep sample-1 records intact. Invitations refer to immutable attempts.
CREATE TABLE IF NOT EXISTS attempts (
  id TEXT PRIMARY KEY,
  owner INTEGER NOT NULL REFERENCES participants(id) ON DELETE CASCADE,
  version TEXT NOT NULL,
  answers TEXT NOT NULL,
  scores TEXT NOT NULL,
  invite TEXT UNIQUE,
  submitted INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS by_owner ON attempts(owner,version,submitted);
CREATE TABLE IF NOT EXISTS comparisons (
  sender TEXT REFERENCES attempts(id) ON DELETE CASCADE,
  guest TEXT REFERENCES attempts(id) ON DELETE CASCADE,
  report TEXT NOT NULL,
  created INTEGER NOT NULL,
  PRIMARY KEY(sender,guest)
);
CREATE INDEX IF NOT EXISTS by_receiver ON comparisons(guest);
