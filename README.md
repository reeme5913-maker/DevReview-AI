# DevReview-AI

A collaborative code style and documentation hub. Developers upload JavaScript / TypeScript code and get a review with quality findings, refactoring suggestions, generated documentation and unit test stubs.

Graduation capstone project, Digital Egypt Pioneers Initiative (DEPI).

## What works today

| Area                                                                                                                  | Status                         |
| --------------------------------------------------------------------------------------------------------------------- | ------------------------------ | --- |
| Frontend: Landing, Login, Dashboard, Upload, Review, Docs and Tests pages                                             | Done                           |
| Code review: `POST /api/review` returns a score, findings, refactoring suggestions, documentation and Jest test stubs | Done (rule-based analysis)     |
| Review page: SVG code map of the uploaded code with CSS animations                                                    | Done                           |
| Docs and Tests pages show the real result of the review, with copy and download                                       | Done                           |
| Backend: MongoDB Atlas connection, snippet upload and retrieval endpoints                                             | Merged                         |
| Auth: JWT login (`POST /api/auth/login`, `GET /api/auth/me`) for a single demo user, no registration yet              | Done (demo)                    |
| Frontend Login page connected to the auth API                                                                         | Done (demo user only)          |     |
| Dashboard figures and the Projects, Team, GitHub and Settings pages                                                   | Static demo data               |
| Unit tests (Jest and React Testing Library)                                                                           | 7 test files, 24 tests         |
| Docker Compose                                                                                                        | Written, needs a full test run |

### About the "AI" review

### Known limitations

- Login works for one demo user only (no registration yet) and users are not stored in the database.
- The `/api/snippets` endpoints are not protected by authentication yet.
- Dashboard figures and the Projects, Team, GitHub and Settings pages use static demo data.

The current analysis is **rule-based**. It detects `var`, `console.log`, the `any` type, `==`, `eval` and very long lines, and it builds documentation and test stubs from the function names it finds. It is designed so the analyzer (`backend/src/services/analyzer.js`) can be replaced by a call to an AI model without changing the API or the frontend.

## Tech Stack

- **Frontend:** React, TypeScript, Vite
- **Backend:** Node.js, Express
- **Database:** MongoDB (Atlas)
- **Auth:** JWT
- **DevOps:** Docker Compose, GitHub
- **Testing:** Jest, React Testing Library

## Project Structure

- `frontend/` - React client
- `backend/` - Express API
- `database/` - Database notes
- `docs/` - API contract and user stories

## Getting Started

### 1. Backend

Create `backend/.env` (see `backend/.env.example`):

```
MONGO_URI=your-mongodb-atlas-connection-string
JWT_SECRET=a-long-random-secret
```

Then run:

```
cd backend
npm install
npm start
```

The API runs on `http://localhost:5000` and `GET /api/health` checks that it is up. Your IP address must be allowed in MongoDB Atlas (Network Access).

### 2. Frontend

```
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Requests to `/api` are proxied to the backend on port 5000.

### 3. Tests

```
cd frontend
npm test
```

### 4. Docker

Create `backend/.env` as above, then run from the project root:

```
docker compose up --build
```

The site runs on `http://localhost:3000` and the API on `http://localhost:5000`.

## Documentation

- [API contract](docs/api-contract.md)
- [User stories and acceptance criteria](docs/user-stories.md)

## Team

| Name                | Role                        |
| ------------------- | --------------------------- |
| Reem Ehab           | Frontend Lead               |
| Sama Hany           | Frontend - Visualization/UI |
| Mohamed Emad        | Backend - API               |
| Hazem Ehab          | Backend - Security          |
| Roaa Yasser         | AI / Prompt Engineering     |
| Malak Mohamed Rabia | QA + DevOps + Docs          |
