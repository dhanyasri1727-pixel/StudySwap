# StudySwap API Contract

## 1. Health Check
- Method: GET
- URL: /health
- Success: 200 OK

## 2. Get All Sessions
- Method: GET
- URL: /sessions
- Success: 200 OK

## 3. Get One Session
- Method: GET
- URL: /sessions/:id
- Success: 200 OK
- Error: 404 Session Not Found

## 4. View Session Bookings
- Method: GET
- URL: /sessions/:id/bookings
- Success: 200 OK
- Error: 404 Session Not Found

## 5. Book a Session
- Method: POST
- URL: /sessions/:id/bookings
- Request Body:
  {
    "alias": "StudentName"
  }

Responses:
- 201: Booking successful
- 400: Invalid alias
- 404: Session not found
- 409: Duplicate booking
- 409: Session full

Session Full Response:
{
  "error": "session_full",
  "message": "This session has no places left."
}

## 6. Cancel a Booking
- Method: DELETE
- URL: /bookings/:id
- Success: 200 OK
- Error: 404 Booking Not Found