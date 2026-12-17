# StudySwap – Session Booking System

## Project Overview
StudySwap is a session booking system developed using Node.js, Express.js and SQLite.

Students can view study sessions, book available places, view bookings and cancel bookings.

The system prevents overbooking and duplicate active bookings.

## Technologies Used
## Technologies Used
- Node.js v26.15.0
- npm 11.21.3
- Express.js
- SQLite
- better-sqlite3

## Requirements
- Node.js
- npm
- Visual Studio Code

## Installation

Clone or download the project.

Open the project folder in VS Code.

Install dependencies:

```bash
npm install
```

## Run the Application

```bash
npm start
```

Server URL:

`http://localhost:3000`

## Health Check

Open:

`http://localhost:3000/health`

Expected response:

```json
{
  "status": "success",
  "message": "StudySwap server is running!"
}
```

## Seed Sessions

| ID | Session | Time | Capacity |
|---|---|---|---|
| S1 | Algebra | Monday 16:00 | 3 |
| S2 | Resume Review | Tuesday 17:00 | 2 |
| S3 | Python | Wednesday 16:00 | 4 |

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /health | Health check |
| GET | /sessions | List sessions |
| GET | /sessions/:id | View session |
| GET | /sessions/:id/bookings | View bookings |
| POST | /sessions/:id/bookings | Book session |
| DELETE | /bookings/:id | Cancel booking |

## Business Rules
1. Only existing sessions can be booked.
2. A session cannot exceed its capacity.
3. Duplicate active bookings are not allowed for the same alias and session.
4. Cancelled bookings do not count towards capacity.
5. Booking information is stored in SQLite.
6. Fictional aliases are used; no login is required.

## Database
The application uses SQLite to store sessions and bookings.

Transactions are used during booking to protect session capacity.

The database is created automatically when the application starts.

## Project Structure

```text
StudySwap/
├── docs/
├── src/
│   ├── database.js
│   └── server.js
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── test-db.js
```

## Documentation
- docs/user-stories.md
- docs/data-model.md
- docs/er-diagram.md
- docs/api-contract.md
- docs/api-examples.md