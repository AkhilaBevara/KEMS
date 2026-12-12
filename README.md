# KERALA E.M SCHOOL — MERN Stack School Website (SWP)

A complete, production-style School Website built with MongoDB, Express.js, React (Vite + Tailwind CSS), and Node.js.

## Features
- **Public School Website**:
  - **Home**: Hero section, school stats, academic programs overview, latest notices, and upcoming events
  - **About Us**: Mission, vision, and campus facilities
  - **Academics**: K–12 curriculum, age groups, subjects, and tuition info
  - **Faculty Directory**: Filterable by department (Science, Mathematics, Humanities, Sports)
  - **Admissions**: Online admission application form with email confirmation
  - **Notices & Events**: Official circulars and upcoming school events
  - **Contact Us**: Inquiry submission form
- **Admin Portal** (JWT auth in `httpOnly` cookie):
  - Review & Approve/Reject student admission applications
  - Publish & delete school notices
  - View & resolve parent/student inquiries

## Setup Instructions

### 1. Backend (`server/`)
```bash
cd server
cp .env.example .env
# Update MONGO_URI, JWT_SECRET in .env
npm install
npm run seed
npm run dev
```

### 2. Frontend (`client/`)
```bash
cd client
cp .env.example .env
npm install
npm run dev
```

## Seeded Accounts
- **Admin:** `admin@oakridge.edu` / `Password123!`
- **Student:** `student@oakridge.edu` / `Password123!`
