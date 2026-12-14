# Full Stack Student Management System

A complete, production-ready **Student Management System** built with **React.js (Vite)**, **Node.js + Express.js**, and **MySQL**. Built following a clean layered full-stack architecture, the application supports full student CRUD operations, debounced search and filtering, pagination, course management, student course enrollments, client- and server-side validation, and responsive design for desktop and mobile devices.

---

## 1. Project Overview

The Student Management System enables administrators to manage student records and course enrollments through an intuitive browser interface backed by a RESTful API and a relational MySQL database.

**Core Architecture Principle:** The browser never connects directly to MySQL. All database queries happen on the Express API server using parameterized SQL queries and environment-stored credentials.

---

## 2. Features & Technology Stack

### Core Features
- **Dashboard Overview:** Live summary cards (total students, active/inactive breakdown, courses, enrollments), recent students table, and quick actions.
- **Student Directory:** Paginated student list with real-time debounced search (by name, email, student code, or department) and department/status filters.
- **Student CRUD:** Create, view, edit, and delete student records with both client-side and server-side validation.
- **Student Profile & Enrollments:** View individual student details, enroll students into available courses, update enrollment status (`enrolled`, `completed`, `dropped`), or remove enrollments.
- **Course Management:** View available courses and add new courses.
- **UX & Reliability:** Delete confirmation modal, toast notifications, loading skeletons/spinners, empty states, 404 handling, and responsive mobile navigation drawer.
- **Security & Validation:** Parameterized `mysql2` queries, centralized error/404 handling, duplicate key conflict (`409`) handling, and configurable CORS origin restriction.

### Technology Stack
| Layer | Technology | Responsibility |
| :--- | :--- | :--- |
| **Frontend** | React 18 + Vite + React Router v6 | UI components, routing, forms, state, API service layer |
| **Styling** | Modern Responsive CSS (CSS Variables) | Clean, responsive layout without heavy dependencies |
| **Backend** | Node.js + Express.js | REST API (`/api/v1`), input validation, business logic |
| **Database** | MySQL 8+ | Persistent relational tables (`students`, `courses`, `enrollments`) |
| **DB Driver** | `mysql2` (Promise Pool) | Parameterized queries and connection pooling |
| **Testing** | Postman Collection + Manual Checklist | API verification and end-to-end testing |

---

## 3. Architecture Diagram

```text
+-----------------------------------+
|      Student / Admin Browser      |
|      React.js + Vite SPA UI       |
|   (Responsive Desktop & Mobile)   |
+-----------------+-----------------+
                  | HTTP / JSON (REST API)
                  v
+-----------------------------------+
|      APPLICATION / API LAYER      |
|    Node.js + Express.js Server    |
|  Routes -> Validators ->          |
|  Controllers -> Services          |
+-----------------+-----------------+
                  | mysql2 Pool (Parameterized SQL)
                  v
+-----------------------------------+
|            DATA LAYER             |
|          MySQL Database           |
|  students | courses | enrollments |
+-----------------------------------+
```

### Folder Structure
```text
student-management-system/
├── client/                        # React + Vite frontend
│   ├── public/
│   │   └── _redirects             # SPA fallback for static hosts (Netlify/Render)
│   ├── src/
│   │   ├── assets/
│   │   ├── components/            # AppLayout, Navbar, Sidebar, StudentTable, StudentForm, etc.
│   │   ├── hooks/                 # useDebounce, useToast
│   │   ├── pages/                 # Dashboard, Students, AddEditStudent, StudentDetails, Courses, NotFound
│   │   ├── services/              # api.js, studentService.js, courseService.js, enrollmentService.js
│   │   ├── utils/                 # validators.js, formatters.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vercel.json                # SPA fallback for Vercel
│   └── vite.config.js
├── server/                        # Node.js + Express backend
│   ├── sql/
│   │   ├── schema.sql             # Database & table definitions
│   │   └── seed.sql               # Sample fictional records
│   ├── src/
│   │   ├── config/                # db.js (MySQL connection pool)
│   │   ├── controllers/           # HTTP request/response handlers
│   │   ├── middleware/            # errorHandler.js, notFoundHandler.js
│   │   ├── routes/                # Express route definitions
│   │   ├── services/              # Business logic & parameterized DB queries
│   │   ├── validators/            # Server-side input validation
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
├── postman/
│   └── Student_Management_API.postman_collection.json
├── .gitignore
└── README.md
```

---

## 4. Prerequisites & Installation

### Prerequisites
- **Node.js** (v18 LTS or newer)
- **npm** (v9 or newer)
- **MySQL Server** (v8.0+ or compatible managed MySQL instance)
- **Git** (optional, for version control)

### Step 1: Install Backend Dependencies
```bash
cd server
npm install
```

### Step 2: Install Frontend Dependencies
```bash
cd ../client
npm install
```

---

## 5. Environment Variable Setup

### Backend (`server/.env`)
Copy `server/.env.example` to `server/.env` and update your local MySQL credentials:

```bash
cp server/.env.example server/.env
```

```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_local_password
DB_NAME=student_management
CLIENT_ORIGIN=http://localhost:5173
```

### Frontend (`client/.env`)
Copy `client/.env.example` to `client/.env`:

```bash
cp client/.env.example client/.env
```

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

> **Security Note:** Never commit `.env` files with real credentials to Git. Only `.env.example` should be committed.

---

## 6. Database Setup Instructions

1. Ensure your MySQL server is running.
2. Run the schema script to create the `student_management` database and tables:

```bash
mysql -u root -p < server/sql/schema.sql
```

3. (Optional, recommended for development) Seed fictional students, courses, and enrollments:

```bash
mysql -u root -p < server/sql/seed.sql
```

### Running Locally

Open two terminals:

**Terminal 1 — Start Backend API:**
```bash
cd server
npm run dev
```
The API starts at `http://localhost:5000`. Verify health at: `http://localhost:5000/api/v1/health`

**Terminal 2 — Start Frontend App:**
```bash
cd client
npm run dev
```
The React UI opens at `http://localhost:5173`.

---

## 7. API Endpoint List

Base URL: `/api/v1`

| Method | Endpoint | Purpose | Success Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Check API and MySQL database connectivity | `200 OK` |
| `GET` | `/students` | List students (`?search=`, `?department=`, `?status=`, `?page=`, `?limit=`) | `200 OK` |
| `GET` | `/students/stats` | Dashboard overview metrics and recent students | `200 OK` |
| `GET` | `/students/:id` | Get a single student profile and enrolled courses | `200 OK` |
| `POST` | `/students` | Create a new student | `201 Created` |
| `PUT` | `/students/:id` | Update an existing student | `200 OK` |
| `DELETE` | `/students/:id` | Delete a student (cascades enrollments) | `204 No Content` |
| `GET` | `/courses` | List available courses (`?search=`, `?department=`) | `200 OK` |
| `POST` | `/courses` | Create a new course | `201 Created` |
| `POST` | `/enrollments` | Enroll a student in a course | `201 Created` |
| `PATCH` | `/enrollments/:id` | Update enrollment status (`enrolled`, `completed`, `dropped`) | `200 OK` |
| `DELETE` | `/enrollments/:id` | Remove an enrollment | `204 No Content` |

### Example Request (`POST /api/v1/students`)
```json
{
  "student_code": "STU2026001",
  "first_name": "Aarav",
  "last_name": "Sharma",
  "email": "aarav@example.com",
  "phone": "9876543210",
  "department": "Computer Science",
  "year_of_study": 2,
  "status": "active"
}
```

### Standard Error Response Format
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please correct the highlighted fields.",
    "details": {
      "email": "Please enter a valid email address."
    }
  }
}
```

### Postman Testing
Import `postman/Student_Management_API.postman_collection.json` into Postman to test all endpoints, validation errors, 409 conflicts, and 404 responses.

---

## 8. Deployment, Screenshots & Live Demo

### Deployment Checklist
- **Frontend:** Run `npm run build` inside `client/` and deploy `client/dist/` to Vercel, Netlify, or Cloudflare Pages. Set `VITE_API_BASE_URL` to your deployed backend URL. SPA fallback rules are included (`vercel.json` and `public/_redirects`).
- **Backend:** Deploy `server/` to Render, Railway, or Fly.io. Configure `PORT`, `NODE_ENV=production`, `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, and `CLIENT_ORIGIN` in the host's environment variables.
- **Database:** Provision a managed MySQL database (e.g., Aiven, Railway MySQL, PlanetScale/AWS RDS) and execute `server/sql/schema.sql`.

### Live Demo & Screenshots
- **Live Frontend URL:** _Add your deployed URL here_
- **Live API Health URL:** _Add your deployed `/api/v1/health` URL here_
- **Screenshots:** _Add screenshots of Dashboard, Student List, Add/Edit Form, and Student Details here before submitting._

---

## 9. Known Limitations & Future Improvements

### Current Scope Limitations
- Designed as an Administrator-first MVP without authentication/login middleware enabled yet.
- Do not expose real student PII on a public deployment before enabling authentication and role-based access control (RBAC).

### Planned Enhancements
- JWT Authentication & Role-Based Access Control (Administrator vs. Student self-service portal).
- Attendance tracking, grades/marks management, and fee records.
- CSV/Excel export for student rosters and enrollment reports.
- Automated unit and integration tests (Jest / Supertest / Vitest).
