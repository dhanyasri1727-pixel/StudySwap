const db = require("./src/database");

console.log("Saved Sessions:");
console.table(db.prepare("SELECT * FROM sessions").all());

console.log("Saved Bookings:");
console.table(db.prepare("SELECT * FROM bookings").all());

db.close();