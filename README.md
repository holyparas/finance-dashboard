# Finance Data Processing and Access Control Backend

## Overview

This project is a backend system for a finance dashboard application. It manages financial records, user roles, and provides aggregated insights for dashboard visualization.

The system is designed with a focus on clean architecture, separation of concerns, and role-based access control.

---

## Tech Stack

- Node.js
- Express.js
- PostgreSQL
- JWT (Authentication)
- bcrypt (Password hashing)

---

## Features

### 1. User Management

- Create and manage users
- Assign roles: `viewer`, `analyst`, `admin`
- Update user status (`active`, `inactive`)
- Enforce role-based permissions

---

### 2. Financial Records Management

- Create, read, update, and delete records
- Each record includes:
  - amount
  - type (income / expense)
  - category
  - note
  - created_at

- Filtering support via query parameters

---

### 3. Dashboard APIs (Insights)

Provides aggregated data for frontend dashboards:

- Total income
- Total expenses
- Net balance
- Category-wise breakdown
- Monthly trends
- Recent activity

---

### 4. Authentication & Authorization

#### Authentication

- Implemented using JWT
- Users log in and receive a token
- Token is required for protected routes

#### Authorization (Role-Based Access Control)

| Role    | Permissions                   |
| ------- | ----------------------------- |
| Viewer  | View dashboard only           |
| Analyst | View records + dashboard      |
| Admin   | Full access (users + records) |

---

### 5. Validation & Error Handling

- Request validation using middleware
- Proper HTTP status codes
- Centralized error handling

---

## API Endpoints

### Auth

```
POST /auth/login
```

---

### Users (Admin only)

```
POST   /users
GET    /users
PATCH  /users/:id
DELETE /users/:id
```

---

### Records

```
POST   /records        (Admin)
GET    /records        (Admin, Analyst)
GET    /records/:id    (Admin, Analyst)
PATCH  /records/:id    (Admin)
DELETE /records/:id    (Admin)
```

---

### Dashboard

```
GET /dashboard/summary
GET /dashboard/categories
GET /dashboard/trends
GET /dashboard/recent
```

Accessible by: `viewer`, `analyst`, `admin`

---

## Database Design

### Users Table

- id
- email (UNIQUE)
- password (hashed)
- role
- status

### Records Table

- id
- amount
- type
- category
- note
- created_at

---

## Setup Instructions

You need postgres installed to make this work.

### 1. Clone repository

```
git clone <your-repo-url>
cd <project-folder>
```

---

### 2. Install dependencies

```
npm install
```

---

### 3. Configure environment variables

Create a `.env` file:

```
DB_USER=postgres
DB_HOST=localhost
DB_NAME=zorvyn
DB_PASSWORD=yourpassword
DB_PORT=5432

JWT_SECRET=your_jwt_secret
```

---

### 4. Run the server

```
node src/app.js
```

---

## Assumptions

- Records are managed at a system level (admin-controlled)
- Authentication is simplified for demonstration purposes
- No pagination implemented for simplicity

---

## Future Improvements

- Pagination for large datasets
- Advanced filtering (date ranges, categories)
- Unit and integration tests
- API documentation (Swagger/Postman)
- Rate limiting and security enhancements

---

## Conclusion

This project demonstrates backend fundamentals including API design, role-based access control, database interaction, and data aggregation. The focus is on clarity, maintainability, and logical structuring rather than unnecessary complexity.
