CREATE TABLE IF NOT EXISTS analytics_events (
  id TEXT PRIMARY KEY, received INTEGER NOT NULL, day TEXT NOT NULL,
  session TEXT NOT NULL, view_id TEXT NOT NULL, path TEXT NOT NULL,
  kind TEXT NOT NULL CHECK(kind IN ('view','engagement','click','video')),
  campaign TEXT NOT NULL, source TEXT NOT NULL, medium TEXT NOT NULL, content TEXT NOT NULL,
  device TEXT NOT NULL, area TEXT NOT NULL, target TEXT NOT NULL,
  x INTEGER, y INTEGER, seconds INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS analytics_received ON analytics_events(received);
CREATE TABLE IF NOT EXISTS analytics_daily_budget (day TEXT PRIMARY KEY, events INTEGER NOT NULL);
CREATE TRIGGER IF NOT EXISTS analytics_budget_guard BEFORE INSERT ON analytics_events
WHEN (SELECT events FROM analytics_daily_budget WHERE day=NEW.day) >= 5000
BEGIN SELECT RAISE(IGNORE); END;
CREATE TRIGGER IF NOT EXISTS analytics_budget_count AFTER INSERT ON analytics_events
BEGIN
 INSERT INTO analytics_daily_budget(day,events) VALUES(NEW.day,1)
 ON CONFLICT(day) DO UPDATE SET events=events+1;
END;
CREATE TABLE IF NOT EXISTS analytics_links (
  campaign TEXT NOT NULL, source TEXT NOT NULL, medium TEXT NOT NULL, content TEXT NOT NULL,
  path TEXT NOT NULL, created INTEGER NOT NULL,
  PRIMARY KEY(campaign, source, medium, content, path)
);
