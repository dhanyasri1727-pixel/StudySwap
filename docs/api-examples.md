```markdown
# StudySwap API Testing Examples

## 1. Health Check
GET /health

Expected: 200 OK

## 2. List Sessions
GET /sessions

Expected: 200 OK

## 3. View Session Details
GET /sessions/S1

Expected: 200 OK

## 4. Successful Booking
POST /sessions/S1/bookings

Request:
```json
{
	"alias": "Dhanya"
}
```

Expected: 201 Created

## 5. Duplicate Booking
POST /sessions/S1/bookings

Request:
```json
{
	"alias": "Dhanya"
}
```

Expected: 409 Conflict

## 6. Session Full
POST /sessions/S1/bookings

Request:
```json
{
	"alias": "Student5"
}
```

Expected: 409 Conflict

Response:
```json
{
	"error": "session_full",
	"message": "This session has no places left."
}
```

## 7. Invalid Alias
POST /sessions/S2/bookings

Request:
```json
{
	"alias": ""
}
```

Expected: 400 Bad Request

## 8. Invalid Session
POST /sessions/S99/bookings

Expected: 404 Not Found

## 9. Cancel Booking
DELETE /bookings/1

Expected: 200 OK
```
