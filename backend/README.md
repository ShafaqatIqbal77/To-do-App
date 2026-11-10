# To-Do App REST API Backend

A production-quality REST API backend for the React To-Do application built with **Node.js**, **Express**, and **MongoDB (Mongoose)** using plain CommonJS JavaScript.

---

## Features

- **CRUD Operations**: Complete task lifecycle management with persistent storage.
- **Top Insertion**: New tasks automatically appear at the top (`order = minOrder - 1`).
- **Drag & Drop Reordering**: Bulk write reordering supporting client-side drag-and-drop.
- **Filter & Search**: Case-insensitive regex search with special character escaping, filter by completion status (`all`, `pending`, `completed`), and priority (`low`, `medium`, `high`).
- **Dashboard Statistics**: Instant calculations for total, completed, pending, completion rate percentage, and pending priority breakdown matching the React UI.
- **Data Export**: Direct JSON export stream with `Content-Disposition: attachment`.
- **Production Hardened**:
  - `helmet` security headers
  - Strict CORS origin restriction (`CLIENT_URL`)
  - Input validation and sanitization using `express-validator`
  - Centralized error handler returning consistent JSON responses
  - Graceful connection recovery and shutdown handlers

---

## Directory Structure

```text
backend/
├── server.js                          # Express app entrypoint & server lifecycle
├── package.json                       # Scripts and project dependencies
├── .env.example                       # Environment template
├── .env                               # Local environment configuration
├── README.md                          # API documentation and curl examples
└── src/
    ├── config/
    │   └── db.js                      # MongoDB connection & runtime event listeners
    ├── controllers/
    │   └── taskController.js          # REST action handlers
    ├── middleware/
    │   ├── asyncHandler.js            # Async error forwarding wrapper
    │   ├── errorHandler.js            # Central error handler
    │   ├── notFound.js                # 404 handler for unmatched routes
    │   └── validate.js                # express-validator rules and formatter
    ├── models/
    │   └── Task.js                    # Mongoose schema and toJSON transform
    └── scripts/
        └── seed.js                    # Database seed script (npm run seed)
```

---

## Prerequisites

- **Node.js** (v16.x or higher, v18+ recommended)
- **MongoDB Community Server** running locally at `mongodb://127.0.0.1:27017` (or MongoDB Atlas connection string)

---

## Installation & Setup

### 1. Navigate to the backend directory
```bash
cd backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment configuration
Create a `.env` file from `.env.example`:
```bash
cp .env.example .env
```

Default `.env` configuration:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/todoapp
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

| Variable | Description | Default |
| :--- | :--- | :--- |
| `PORT` | Port the Express server listens on | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/todoapp` |
| `CLIENT_URL` | Allowed client origin for CORS requests | `http://localhost:3000` |
| `NODE_ENV` | Application environment (`development` / `production`) | `development` |

### 4. Seed the database with sample tasks
Populate MongoDB with 5 sample tasks having mixed priorities and completion statuses:
```bash
npm run seed
```

### 5. Start the server
- **Development mode (with auto-reload via nodemon):**
  ```bash
  npm run dev
  ```
- **Production mode:**
  ```bash
  npm start
  ```

---

## API Endpoints Summary

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Health check endpoint (`{ status: 'ok' }`) |
| `GET` | `/tasks` | List tasks with optional query filters (`status`, `search`, `priority`) |
| `POST` | `/tasks` | Create a new task (automatically placed at the top) |
| `GET` | `/tasks/stats` | Aggregated dashboard statistics (priority counts for pending tasks) |
| `GET` | `/tasks/export` | Download all tasks as a JSON file |
| `PUT` | `/tasks/reorder` | Bulk reorder tasks using an array of task IDs |
| `DELETE` | `/tasks/completed` | Delete all completed tasks |
| `GET` | `/tasks/:id` | Get single task details |
| `PATCH` | `/tasks/:id` | Update task text, priority, or completed state |
| `PATCH` | `/tasks/:id/toggle` | Toggle task completion state (`true` ⇄ `false`) |
| `DELETE` | `/tasks/:id` | Delete a single task |

---

## Curl Testing Examples

### 1. Health Check
```bash
curl -X GET http://localhost:5000/api/health
```
**Response (200 OK):**
```json
{
  "status": "ok"
}
```

---

### 2. Get All Tasks
```bash
curl -X GET http://localhost:5000/api/tasks
```
**With Filtering & Search:**
```bash
# Filter pending tasks
curl -X GET "http://localhost:5000/api/tasks?status=pending"

# Filter by high priority
curl -X GET "http://localhost:5000/api/tasks?priority=high"

# Search tasks by keyword (case-insensitive)
curl -X GET "http://localhost:5000/api/tasks?search=project"

# Combined query
curl -X GET "http://localhost:5000/api/tasks?status=pending&priority=high&search=slides"
```
**Response (200 OK):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": "6730a9e8b3b4f53c12345678",
      "text": "Complete project presentation slides",
      "completed": false,
      "priority": "high",
      "order": -1,
      "createdAt": "2026-11-10T10:00:00.000Z",
      "updatedAt": "2026-11-10T10:00:00.000Z"
    }
  ]
}
```

---

### 3. Create a New Task
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"text": "Design REST API schema", "priority": "high"}'
```
**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "6730a9e8b3b4f53c87654321",
    "text": "Design REST API schema",
    "completed": false,
    "priority": "high",
    "order": -2,
    "createdAt": "2026-11-10T10:05:00.000Z",
    "updatedAt": "2026-11-10T10:05:00.000Z"
  }
}
```

---

### 4. Get Dashboard Statistics
```bash
curl -X GET http://localhost:5000/api/tasks/stats
```
**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "total": 5,
    "completed": 2,
    "pending": 3,
    "completionRate": 40,
    "priority": {
      "high": 1,
      "medium": 1,
      "low": 1
    }
  },
  "total": 5,
  "completed": 2,
  "pending": 3,
  "completionRate": 40,
  "priority": {
    "high": 1,
    "medium": 1,
    "low": 1
  }
}
```

---

### 5. Reorder Tasks (Drag & Drop)
Pass the complete list of task IDs in the new order:
```bash
curl -X PUT http://localhost:5000/api/tasks/reorder \
  -H "Content-Type: application/json" \
  -d '{
    "orderedIds": [
      "6730a9e8b3b4f53c87654321",
      "6730a9e8b3b4f53c12345678"
    ]
  }'
```
**Response (200 OK):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": "6730a9e8b3b4f53c87654321",
      "text": "Design REST API schema",
      "completed": false,
      "priority": "high",
      "order": 0,
      "createdAt": "2026-11-10T10:05:00.000Z",
      "updatedAt": "2026-11-10T10:05:00.000Z"
    },
    {
      "id": "6730a9e8b3b4f53c12345678",
      "text": "Complete project presentation slides",
      "completed": false,
      "priority": "high",
      "order": 1,
      "createdAt": "2026-11-10T10:00:00.000Z",
      "updatedAt": "2026-11-10T10:00:00.000Z"
    }
  ]
}
```

---

### 6. Toggle Task Completion
```bash
curl -X PATCH http://localhost:5000/api/tasks/6730a9e8b3b4f53c12345678/toggle
```
**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "6730a9e8b3b4f53c12345678",
    "text": "Complete project presentation slides",
    "completed": true,
    "priority": "high",
    "order": 1,
    "createdAt": "2026-11-10T10:00:00.000Z",
    "updatedAt": "2026-11-10T10:10:00.000Z"
  }
}
```

---

### 7. Update Task Details
```bash
curl -X PATCH http://localhost:5000/api/tasks/6730a9e8b3b4f53c12345678 \
  -H "Content-Type: application/json" \
  -d '{"text": "Finalize client presentation deck", "priority": "medium"}'
```
**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "6730a9e8b3b4f53c12345678",
    "text": "Finalize client presentation deck",
    "completed": true,
    "priority": "medium",
    "order": 1,
    "createdAt": "2026-11-10T10:00:00.000Z",
    "updatedAt": "2026-11-10T10:12:00.000Z"
  }
}
```

---

### 8. Delete a Single Task
```bash
curl -X DELETE http://localhost:5000/api/tasks/6730a9e8b3b4f53c12345678
```
**Response (200 OK):**
```json
{
  "success": true,
  "message": "Task deleted",
  "id": "6730a9e8b3b4f53c12345678"
}
```

---

### 9. Delete All Completed Tasks
```bash
curl -X DELETE http://localhost:5000/api/tasks/completed
```
**Response (200 OK):**
```json
{
  "success": true,
  "message": "Successfully deleted 2 completed task(s)",
  "deletedCount": 2
}
```

---

### 10. Export All Tasks as JSON
```bash
curl -X GET http://localhost:5000/api/tasks/export -OJ
```
This triggers a download attachment named `tasks-export-<date>.json`.

---

## Error & Validation Responses

All validation and runtime errors return standardized JSON responses:

### Validation Error (400 Bad Request)
```json
{
  "success": false,
  "message": "Task text is required",
  "errors": [
    {
      "field": "text",
      "message": "Task text is required",
      "value": ""
    }
  ]
}
```

### Not Found Error (404 Not Found)
```json
{
  "success": false,
  "message": "Task not found with ID: 6730a9e8b3b4f53c99999999"
}
```
