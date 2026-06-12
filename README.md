# Student Attendance Management System

A full-stack MERN application with Docker and CI/CD for managing student attendance.

## Tech Stack

- **Frontend**: React, Tailwind CSS, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **DevOps**: Docker, Docker Compose, GitHub Actions

## Project Structure

```
attendance-system/
├── frontend/                  # React application
│   ├── src/
│   │   ├── components/        # Layout component
│   │   ├── context/           # Auth context
│   │   ├── pages/             # Login, Dashboard, Students, Attendance
│   │   ├── App.js
│   │   ├── api.js
│   │   └── index.js
│   ├── public/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── backend/                   # Node.js API
│   ├── models/                # Student, Attendance schemas
│   ├── routes/                # auth, students, attendance routes
│   ├── server.js
│   ├── Dockerfile
│   └── package.json
├── .github/
│   └── workflows/
│       └── ci-cd.yml          # GitHub Actions pipeline
├── docker-compose.yml
└── README.md
```

## Login Credentials

```
Email:    admin@attendance.com
Password: admin123
```

## Features

- **Dashboard**: Stats cards showing total, present, and absent students
- **Students**: Add and delete students with name and roll number
- **Attendance**: Mark students present/absent by date and save to MongoDB

---

## Running Locally (Without Docker)

### Prerequisites
- Node.js 18+
- MongoDB running locally

### Backend

```bash
cd backend
npm install
# Edit .env: set MONGO_URI=mongodb://localhost:27017/attendancedb
npm start
```

Backend runs at: http://localhost:5000

### Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs at: http://localhost:3000

---

## Running with Docker (Recommended)

### Prerequisites
- Docker Desktop installed and running

### Start all services

```bash
docker compose up --build
```

This starts:
- MongoDB on port 27017
- Backend on port 5000
- Frontend on port 3000

### Access the app

Open your browser: **http://localhost:3000**

### Stop all services

```bash
docker compose down
```

### Stop and remove data

```bash
docker compose down -v
```

---

## GitHub Actions CI/CD

The pipeline runs automatically on every push to `main`:

1. **Backend Check** – installs dependencies and verifies all files
2. **Frontend Build** – installs dependencies and builds React app
3. **Docker Validate** – validates docker-compose.yml syntax

### Setup on GitHub

1. Create a new GitHub repository
2. Push this project to the `main` branch:

```bash
git init
git add .
git commit -m "Initial commit: Student Attendance Management System"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

3. Go to your repo → **Actions** tab to see the pipeline running

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/login | Admin login |
| GET | /api/students | Get all students |
| POST | /api/students | Add a student |
| DELETE | /api/students/:id | Delete a student |
| GET | /api/attendance | Get attendance records |
| GET | /api/attendance/stats | Get dashboard stats |
| POST | /api/attendance/save | Save attendance for a date |

---

## Docker Commands Reference

```bash
# Build and start
docker compose up --build

# Start in background
docker compose up -d --build

# View running containers
docker ps

# View logs
docker compose logs -f

# Stop containers
docker compose down
```
