# SocietyHub — Apartment Society Manager

A full-stack MERN starter implementing resident, guard and admin workflows.

## Requirements
- Node.js 18+
- MongoDB running locally or a MongoDB Atlas connection string

## Setup

### Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### Frontend (new terminal)
```bash
cd frontend
npm install
npm run dev
```
Frontend: http://localhost:5173  
Backend: http://localhost:5000

Create the first admin using `POST /api/auth/register` with `"role":"admin"` in development. In a real deployment, public admin registration must be disabled and admin creation restricted.

## Demo workflow
1. Register a resident and a guard from the register screen.
2. Register an admin (development only) or update a user's role in MongoDB.
3. Admin creates notices and monthly dues.
4. Resident raises complaints and creates visitor passes.
5. Guard verifies the pass code. A pass is consumed exactly once.

## Security notes
- Access JWTs are short-lived; refresh JWTs are stored hashed in the database and rotated on refresh.
- For production, move refresh tokens to secure, HttpOnly cookies, add rate limiting, email/phone verification, audit logs, HTTPS, CSRF protections where applicable, and restrict admin provisioning.
- Payment status is an administrative record only; no payment gateway is integrated.
