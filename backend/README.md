# Portfolio Backend — Optional Contact API

Express + MongoDB REST API for persistent contact enquiry storage. The `frontend/` portfolio remains fully functional even when this backend is not running.

## Setup & Run

```bash
cd backend
npm install
cp .env.example .env
npm start
```

## Endpoints

- `GET /api/health` — Returns API & MongoDB connection status.
- `POST /api/contact` — Validates, sanitizes, rate-limits, and persists contact form enquiries.
