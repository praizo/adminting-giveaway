import Database from "better-sqlite3";

const db = new Database('giveaways.db');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS giveaways (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    endsAt DATETIME NOT NULL,
    isActive BOOLEAN DEFAULT TRUE
  );

  CREATE TABLE IF NOT EXISTS entries (
    id TEXT PRIMARY KEY,
    giveawayId TEXT NOT NULL,
    anonymousCode TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (giveawayId) REFERENCES giveaways (id)
  );

  CREATE TABLE IF NOT EXISTS winners (
    id TEXT PRIMARY KEY,
    giveawayId TEXT NOT NULL,
    entryId TEXT NOT NULL,
    anonymousCode TEXT NOT NULL,
    pickedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (giveawayId) REFERENCES giveaways (id),
    FOREIGN KEY (entryId) REFERENCES entries (id)
  );
`);

export default db;