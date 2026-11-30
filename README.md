# MediMate – Smart Healthcare Management System

MERN app with three roles (Patient, Doctor, Admin): doctor search, appointment booking with slot
availability and double-booking protection, doctor verification, diagnoses, digital prescriptions,
medical records, notifications (in-app + email), analytics.

**Stack:** React + Vite + Tailwind • Node + Express • MongoDB Atlas + Mongoose • JWT (access + refresh) •
bcrypt • Cloudinary • Lucide • React Hot Toast

## Requirements
Node.js 18+ and a free MongoDB Atlas cluster (Cloudinary + SMTP are optional).

## 1. Backend (terminal 1)
```bash
cd backend
npm install
```
Open `backend/.env` and set **MONGO_URI** (Atlas → Connect → Drivers). JWT secrets are already generated.
Optional: Cloudinary keys (profile pictures) and SMTP settings (emails; without SMTP they are only logged).

```bash
npm run seed     # creates 10 specializations + the admin account (ADMIN_EMAIL / ADMIN_PASSWORD in .env)
npm run dev      # API on http://localhost:5000
```
Default admin: `admin@medimate.com` / `Admin@12345` (change it in `.env` before seeding).

## 2. Frontend (terminal 2)
```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
```
No frontend `.env` needed: Vite proxies `/api` to `localhost:5000`.

## Try the full flow
1. Register a **Doctor** (pick a specialization) → they see "awaiting verification".
2. Log in as **Admin** → Doctors → *Approve*.
3. Register a **Patient** → Find doctors → Book → pick date + slot.
4. Doctor → Appointments → *Accept* → *Diagnosis / Rx* (write diagnosis, prescription, mark completed).
5. Patient sees status, prescription and medical record. Admin sees analytics.

## Appointment statuses
Pending → Confirmed → Completed; also Cancelled and Rejected. A unique database index plus a server
check prevent two active appointments for the same doctor, date and time.
Slots in the past are hidden using the server's clock/timezone.

## Security
bcrypt (12 rounds) • JWT access (15m) + rotating refresh tokens (stored hashed) • role middleware •
express-validator on inputs • helmet • rate limiting on login/register • passwords/tokens never returned •
admins can only be created by the seed script or `POST /api/admin/doctors` (doctors) – never by public signup •
unverified doctors cannot be booked.

## API overview (all under /api)
- Auth: `POST /auth/register|login|refresh|logout`, `GET /auth/me`
- Profile: `PUT /users/profile`, `PUT /users/password`, `POST /users/avatar`
- Doctors: `GET /doctors?search&specialization&location&page`, `GET /doctors/:id`, `GET /doctors/:id/slots?date=`,
  `GET|PUT /doctors/me/profile`, `GET /doctors/me/patients`
- Appointments: `POST /appointments`, `GET /appointments/mine|doctor`, `PATCH /appointments/:id/status`,
  `PUT /appointments/:id/diagnosis`
- Prescriptions/records: `POST /prescriptions`, `GET /prescriptions/mine|doctor`, `GET /records/mine`,
  `GET /records/patient/:id`
- Admin: `/admin/stats|users|doctors|appointments`, doctor verification, `/specializations` CRUD
- Notifications: `GET /notifications`, `PATCH /notifications/read-all|:id/read`

## Production build
```bash
cd frontend && npm run build   # outputs frontend/dist
cd ../backend && NODE_ENV=production npm start
```
Set `CLIENT_URL` in the backend `.env` to your deployed frontend URL, and point your host's `/api`
proxy/rewrite (or an axios baseURL) at the backend.
