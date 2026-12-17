
# StudySwap – Data Model

## 1. Sessions Table

This table stores all study session details.

| Field | Data Type | Description |
|---|---|---|
| id | TEXT | Primary key |
| title | TEXT | Name of the session |
| start | TEXT | Session date and time |
| capacity | INTEGER | Maximum number of students |

### Sample Data

| ID | Title | Start | Capacity |
|---|---|---|---|
| S1 | Algebra | Monday 16:00 | 3 |
| S2 | Resume Review | Tuesday 17:00 | 2 |
| S3 | Python | Wednesday 16:00 | 4 |

## 2. Bookings Table

This table stores student booking details.

| Field | Data Type | Description |
|---|---|---|
| id | INTEGER | Primary key |
| sessionId | TEXT | Foreign key referencing Sessions |
| alias | TEXT | Student fictional name |
| status | TEXT | confirmed or cancelled |

## 3. Relationship

- One session can have many bookings.
- One booking belongs to one session.
- Session ID connects both tables.

## 4. Business Rules

1. Only existing sessions can be booked.
2. Confirmed bookings cannot exceed session capacity.
3. The same alias cannot book the same session twice actively.
4. Cancelling a booking frees one place.
5. Cancelled bookings are not counted.
6. Booking details must remain saved after server restart.

## 5. Capacity Enforcement

SQLite database transactions will be used to protect booking operations.

The system checks available capacity and inserts a booking within the same transaction.

This prevents two simultaneous booking requests from taking the same last place.
