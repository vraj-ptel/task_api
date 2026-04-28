# Mini Task Management API

A RESTful Task Management backend API built with **Node.js**, **Express**, and **MongoDB**.

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB + Mongoose
- **Auth:** JWT (jsonwebtoken)
- **Password Hashing:** bcryptjs
- **Validation:** express-validator

---

## Project Structure

```
task-api/

src/
    ├──index.ts
    ├── config/
    │   └── db.ts              # MongoDB connection
    ├── controllers/
    │   ├── authController.ts  # Register & Login logic
    │   └── taskController.ts  # CRUD task logic
    ├── middlewares/
    │   └── authMiddleware.ts  # JWT protect middleware
    ├── models/
    │   ├── User.ts            # User schema
    │   └── Task.ts            # Task schema
    └── routes/
        ├── authRoutes.ts      # /api/auth/*
        └── taskRoutes.ts      # /api/tasks/*
```

---

## Setup Instructions

### Prerequisites

- Node.js v16+
- MongoDB (local or MongoDB Atlas)

### 1. Clone the repository

```bash
git clone <repo-url>
cd task-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` with your values:

```env
PORT=8000
MONGO_URI=mongodb://localhost:27017/task_management
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRES_IN=7d
```

### 4. Run the server

**Development (with auto-reload):**

```bash
npm run dev
```

**Production:**

```bash
npm start
```

Server will be running at `http://localhost:8000`

---

## Environment Variables

| Variable         | Description                       | Example                               |
| ---------------- | --------------------------------- | ------------------------------------- |
| `PORT`           | Port the server runs on           | `8000`                                |
| `MONGO_URI`      | MongoDB connection string         | `mongodb://localhost:27017/task_mgmt` |
| `JWT_SECRET`     | Secret key for signing JWT tokens | `mysecretkey123`                      |
| `JWT_EXPIRES_IN` | JWT token expiry duration         | `7d`                                  |

---

## API Documentation

### Base URL

```
http://localhost:8000/api
```

---

### Auth Endpoints

#### Register User

```
POST /api/auth/register
```

**Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456"
}
```

**Response (201):**

```json
{
  "message": "User registered successfully",
  "user": {
    "id": "64abc...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

---

#### Login User

```
POST /api/auth/login
```

**Body:**

```json
{
  "email": "john@example.com",
  "password": "123456"
}
```

**Response (200):**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Task Endpoints

> All task endpoints require the `Authorization` header:
>
> ```
> Authorization: Bearer <token>
> ```

---

#### Create Task

```
POST /api/tasks
```

**Body:**

```json
{
  "title": "Build API",
  "description": "Create task API",
  "status": "todo"
}
```

**Response (201):** Returns created task object.

---

#### Get All Tasks

```
GET /api/tasks
```

**Query Parameters (all optional):**

| Param    | Type   | Description                        | Example        |
| -------- | ------ | ---------------------------------- | -------------- |
| `status` | string | Filter by status                   | `?status=todo` |
| `page`   | number | Page number (default: 1)           | `?page=2`      |
| `limit`  | number | Results per page (default: 10)     | `?limit=5`     |
| `sort`   | string | Sort by createdAt: `asc` or `desc` | `?sort=asc`    |

**Response (200):**

```json
{
  "tasks": [...],
  "pagination": {
    "total": 25,
    "page": 1,
    "limit": 10,
    "totalPages": 3
  }
}
```

---

#### Update Task

```
PUT /api/tasks/:id
```

**Body (all fields optional):**

```json
{
  "title": "Updated Title",
  "description": "Updated description",
  "status": "in-progress"
}
```

**Response (200):** Returns updated task object.

---

#### Delete Task

```
DELETE /api/tasks/:id
```

**Response (200):**

```json
{
  "message": "Task deleted successfully"
}
```

---

## Error Responses

All errors return structured JSON:

```json
{
  "error": "Error message here"
}
```

| Status | Meaning                              |
| ------ | ------------------------------------ |
| 400    | Bad Request / Validation Error       |
| 401    | Unauthorized (missing/invalid token) |
| 403    | Forbidden (not task owner)           |
| 404    | Not Found                            |
| 500    | Internal Server Error                |

---

## Bonus Features Implemented

- ✅ Pagination for task listing (`?page=1&limit=10`)
- ✅ Filter tasks by status (`?status=todo`)
- ✅ Sort tasks by creation date (`?sort=asc|desc`)
