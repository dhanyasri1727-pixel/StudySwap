
# StudySwap – Entity Relationship Diagram

```mermaid
erDiagram
    SESSIONS ||--o{ BOOKINGS : has

    SESSIONS {
        TEXT id PK
        TEXT title
        TEXT start
        INTEGER capacity
    }

    BOOKINGS {
        INTEGER id PK
        TEXT sessionId FK
        TEXT alias
        TEXT status
    }
```

## Relationship Explanation

1. One session can have multiple bookings.
2. Each booking belongs to only one session.
3. Session ID connects the Sessions and Bookings tables.
4. Primary Key (PK) uniquely identifies each record.
5. Foreign Key (FK) connects bookings to an existing session.

## Capacity Enforcement

Capacity is enforced during booking using a SQLite transaction.

1. Begin an immediate transaction.
2. Count confirmed bookings.
3. Check available capacity.
4. Insert the booking if a place is available.
5. Reject the request if the session is full.
6. Commit the transaction.

This prevents simultaneous requests from exceeding the session capacity.
```

Save using **Ctrl + S**.

## Step 16 – View your diagram

To see the Mermaid diagram visually:

1. Open Extensions in VS Code (`Ctrl + Shift + X`).
2. Search for **Markdown Preview Mermaid Support**.
3. Install it.
4. Open `er-diagram.md`.
5. Press `Ctrl + Shift + V`.

<AsyncImage query="VS Code markdown preview Mermaid ER diagram example sessions bookings" aspectRatio="16:9" width="100%"/>

## Step 17 – Week 1 progress

<box border radius="lg" padding={3} gap={3}>
  **StudySwap documentation checklist**
  <row align="center" justify="between">
    User stories
    <badge color="success">Done</badge>
  </row>
  <row align="center" justify="between">
    Data model
    <badge color="success">Done</badge>
  </row>
  <row align="center" justify="between">
    ER diagram
    <badge color="info">Creating now</badge>
  </row>
  <row align="center" justify="between">
    Setup README
    <badge color="secondary">Pending</badge>
  </row>
  <row align="center" justify="between">
    Health check screenshot
    <badge color="success">Working</badge>
  </row>
</box>

**Your next task:** Save the ER diagram and tell me `DONE`.

After that, we'll create the Setup README with exact installation and running commands, as required in your CareerSwami project brief. 🚀