
# Lost and Found Management System

A web application for reporting and recovering lost items.

## Technology Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB

## Team Features
1. User Authentication
2. Lost Item Management
3. Found Item Management
4. Search and Matching
5. Claim and Recovery

## Project Management
Jira Scrum - 4 Weekly Sprints

## Run locally

Use Node.js and run the backend and frontend in separate terminals.

1. In `backend`, install dependencies with `npm ci`.
2. Create `backend/.env` and set `MONGODB_URI` to a MongoDB connection string
   and `JWT_SECRET` to a private signing secret.
3. Start the API with `npm start` (it listens on port 5000).
4. In `frontend`, install dependencies with `npm ci`, then run `npm run dev`.
5. Open the local URL printed by Vite (normally `http://localhost:5173`).

The Vite development server proxies `/api` requests to the backend. The Lost
Item report is available at `/lost-item`; Found Item reporting is at
`/found-item` and requires a signed-in user to submit a report.

To enable admin workflows, set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in
`backend/.env`, then run `node scripts/seedAdmin.js` from the backend folder.
