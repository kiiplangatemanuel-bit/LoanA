# Airtel — Loan Application Management

Full-stack loan application management platform with an applicant portal, admin dashboard, unique application links, MongoDB persistence, and Telegram notifications.

## Safety boundary
The `code` and `tvReference` fields are **non-sensitive application reference identifiers only**. They must use the required `APP-` and `TV-` prefixes. The application does not request, store, or forward OTPs, PINs, passwords, banking credentials, or authentication codes.

## Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Admin authentication: bcrypt + JWT
- Notifications: Telegram Bot API

## Local setup
1. Copy `server/.env.example` to `server/.env` and configure values.
2. Install dependencies: `npm install`.
3. Run both apps: `npm run dev`.
4. Frontend: http://localhost:5173
5. API health: http://localhost:4000/api/health

## First admin
Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in the server environment. The server bootstraps this admin account if it does not exist. Change the password after first login.

## Important
Loan application submission or reference verification does not constitute loan approval, a promise of disbursement, or a guarantee of eligibility. Publish accurate lender identity, loan terms, fees, eligibility criteria, and privacy information before accepting real applications.

See `docs/DEPLOYMENT.md` for deployment and production configuration.
