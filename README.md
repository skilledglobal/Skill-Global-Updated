# Skilled Global - Ultra High-Contrast Edition (Frontend + Backend)

frontend/  -> React + Vite + Tailwind v4 (new ultra-contrast theme)   http://localhost:5173
backend/   -> Node + Express + MongoDB (emails themed to match)       http://localhost:5000
postman/   -> Postman collection for testing the API

## Backend (terminal 1)
cd backend && npm install && cp .env.example .env   (Windows: copy)
Edit .env: MONGO_URI, JWT_SECRET (32+ chars), CLIENT_URL=http://localhost:5173, ADMIN_EMAIL, ADMIN_PASSWORD
npm run create-admin   (once)
npm run dev            -> check http://localhost:5000/api/health

## Frontend (terminal 2)
cd frontend && npm install && npm run dev      -> http://localhost:5173
Production: npm run build  (output in frontend/dist)

## Theme
All colors live in frontend/src/index.css (@theme block). Change a shade there and the whole site follows.
