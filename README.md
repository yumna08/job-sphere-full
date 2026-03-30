# JobSphere Full Stack App

JobSphere is a React + Tailwind frontend with a small Express backend for authentication and job listings.

## Project Structure

- `frontend/` React app with Tailwind CSS, Zustand, Zod, and Framer Motion
- `backend/` Express API with file-based persistence in `backend/data`

## Requirements

- Node.js 18 or newer
- npm

## Run Locally

### Backend

```bash
cd backend
npm install
npm run dev
```

The backend runs on `http://localhost:5000`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on Vite's default dev server.

## Available API Routes

- `GET /health`
- `POST /api/auth/register`
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/signin`
- `GET /api/jobs`
- `POST /api/jobs/seed`

## Notes

- The backend uses local JSON files for persistence, so no database setup is required.
- If auth state looks stale in the browser, clear site data or localStorage and sign in again.
