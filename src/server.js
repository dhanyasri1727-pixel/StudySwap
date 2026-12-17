
const express = require("express");
const db = require("./database");

const app = express();
const PORT = 3000;

app.use(express.json());

// Health Check API
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "StudySwap server is running!"
    });
});

// Get All Sessions
app.get("/sessions", (req, res) => {
    const sessions = db.prepare(`
        SELECT * FROM sessions
    `).all();

    res.status(200).json(sessions);
});

// Get One Session by ID
app.get("/sessions/:id", (req, res) => {
    const session = db.prepare(`
        SELECT * FROM sessions WHERE id = ?
    `).get(req.params.id);

    if (!session) {
        return res.status(404).json({
            error: "session_not_found"
        });
    }

    res.status(200).json(session);
});

// Book a Session
app.post("/sessions/:id/bookings", (req, res) => {
    const { alias } = req.body;
    const sessionId = req.params.id;

    if (typeof alias !== "string" || !alias.trim()) {
        return res.status(400).json({
            error: "invalid_alias",
            message: "Alias is required."
        });
    }

    try {
        const bookTransaction = db.transaction(() => {

            // Check whether session exists
            const session = db.prepare(
                "SELECT * FROM sessions WHERE id = ?"
            ).get(sessionId);

            if (!session) {
                throw new Error("SESSION_NOT_FOUND");
            }

            // Check duplicate active booking
            const existingBooking = db.prepare(`
                SELECT id FROM bookings
                WHERE sessionId = ?
                AND alias = ?
                AND status = 'confirmed'
            `).get(sessionId, alias.trim());

            if (existingBooking) {
                throw new Error("DUPLICATE_BOOKING");
            }

            // Count confirmed bookings
            const count = db.prepare(`
                SELECT COUNT(*) AS total
                FROM bookings
                WHERE sessionId = ?
                AND status = 'confirmed'
            `).get(sessionId).total;

            // Check session capacity
            if (count >= session.capacity) {
                throw new Error("SESSION_FULL");
            }

            // Insert new booking
            const result = db.prepare(`
                INSERT INTO bookings (sessionId, alias)
                VALUES (?, ?)
            `).run(sessionId, alias.trim());

            return result.lastInsertRowid;
        });

        // Execute immediate transaction
        const bookingId = bookTransaction.immediate();

        res.status(201).json({
            message: "Booking successful!",
            bookingId
        });

    } catch (error) {

        if (error.message === "SESSION_NOT_FOUND") {
            return res.status(404).json({
                error: "session_not_found"
            });
        }

        if (error.message === "DUPLICATE_BOOKING") {
            return res.status(409).json({
                error: "duplicate_booking",
                message: "You already have an active booking."
            });
        }

        if (error.message === "SESSION_FULL") {
            return res.status(409).json({
                error: "session_full",
                message: "This session has no places left."
            });
        }

        if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
            return res.status(409).json({
                error: "duplicate_booking",
                message: "You already have an active booking."
            });
        }

        console.error(error);

        res.status(500).json({
            error: "server_error"
        });
    }
});

 // View Bookings for a Session
app.get("/sessions/:id/bookings", (req, res) => {
    const sessionId = req.params.id;

    const session = db.prepare(
        "SELECT * FROM sessions WHERE id = ?"
    ).get(sessionId);

    if (!session) {
        return res.status(404).json({
            error: "session_not_found"
        });
    }

    const bookings = db.prepare(`
        SELECT * FROM bookings
        WHERE sessionId = ?
        ORDER BY id
    `).all(sessionId);

    res.status(200).json(bookings);
});

// Cancel a Booking
app.delete("/bookings/:id", (req, res) => {
    const bookingId = req.params.id;

    const booking = db.prepare(`
        SELECT * FROM bookings
        WHERE id = ?
        AND status = 'confirmed'
    `).get(bookingId);

    if (!booking) {
        return res.status(404).json({
            error: "booking_not_found",
            message: "Active booking not found."
        });
    }

    db.prepare(`
        UPDATE bookings
        SET status = 'cancelled'
        WHERE id = ?
    `).run(bookingId);

    res.status(200).json({
        message: "Booking cancelled successfully!"
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(
        `StudySwap server running at http://localhost:${PORT}`
    );
});
