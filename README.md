# Student Registration System

A small Node.js + Express + MongoDB application for registering students (create, list, update, delete) with a minimal frontend.

Prerequisites
- Node.js (14+)
- npm
- MongoDB (local or Atlas)

Setup (PowerShell)

1. Copy the environment file and set your MongoDB URI:

```powershell
Copy-Item .env.example .env
# Edit .env and set MONGODB_URI
notepad .env
```

2. Install dependencies:

```powershell
npm install
```

3. Start the app (development):

```powershell
npm run dev
```

Start (production):

```powershell
npm start
```

API endpoints
- GET /api/students - list all students
- POST /api/students - create a student (JSON body: { name, email, age })
- GET /api/students/:id - get single student
- PUT /api/students/:id - update student
- DELETE /api/students/:id - delete student

Frontend
Open http://localhost:3000 in your browser. Use the form to add students and manage them.

Notes
- Make sure your MongoDB instance is accessible and MONGODB_URI in `.env` is set.
- If you don't have MongoDB, create a free cluster on MongoDB Atlas and use its connection string.
