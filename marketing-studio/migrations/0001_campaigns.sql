CREATE TABLE campaigns (
 id TEXT PRIMARY KEY,
 title TEXT NOT NULL,
 service TEXT NOT NULL,
 format TEXT NOT NULL,
 status TEXT NOT NULL CHECK (status IN ('draft','review','approved')),
 caption TEXT NOT NULL,
 audience TEXT NOT NULL,
 asset TEXT NOT NULL,
 scheduled TEXT NOT NULL,
 rights INTEGER NOT NULL CHECK (rights IN (0,1)),
 updated TEXT NOT NULL
);
CREATE INDEX campaigns_updated ON campaigns(updated DESC);
