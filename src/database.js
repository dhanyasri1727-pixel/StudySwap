const Database = require("better-sqlite3");

const db = new Database("studyswap.db");

db.pragma("foreign_keys = ON");

db.exec(`
	CREATE TABLE IF NOT EXISTS sessions (
		id TEXT PRIMARY KEY,
		title TEXT NOT NULL,
		start TEXT NOT NULL,
		capacity INTEGER NOT NULL
	);

	CREATE TABLE IF NOT EXISTS bookings (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		sessionId TEXT NOT NULL,
		alias TEXT NOT NULL,
		status TEXT NOT NULL DEFAULT 'confirmed'
			CHECK(status IN ('confirmed', 'cancelled')),
		FOREIGN KEY (sessionId) REFERENCES sessions(id)
	);

	CREATE UNIQUE INDEX IF NOT EXISTS unique_active_booking
	ON bookings(sessionId, alias)
	WHERE status = 'confirmed';
`);

const insertSession = db.prepare(`
	INSERT OR IGNORE INTO sessions (id, title, start, capacity)
	VALUES (?, ?, ?, ?)
`);

insertSession.run("S1", "Algebra", "Monday 16:00", 3);
insertSession.run("S2", "Resume Review", "Tuesday 17:00", 2);
insertSession.run("S3", "Python", "Wednesday 16:00", 4);

console.log("StudySwap database created successfully!");

module.exports = db;
