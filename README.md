# Velvet & Stone Hotel

Premium public hotel website and hotel management system. See [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md) for the product requirements, architecture, design direction, and phased roadmap.

## Phase 4 status

- React/Vite frontend initialized.
- Django REST API project initialized with environment-based MySQL settings.
- Supplied hotel exterior, logo, and visitor-site visual reference stored in `frontend/public/`.
- Staff accounts use Django password hashing, JWT access/refresh tokens, named hotel roles, and capability-based API authorization.
- Seeded staff roles and capabilities are managed through the Django admin. A minimal employee profile stores department and employment details, not payroll.
- Visitor pages are available at `/`, `/about`, `/rooms`, `/facilities`, `/gallery`, `/contact`, and `/book`.
- The booking search retains selected dates and guests while browsing. Room inventory, contact details, online enquiries, and reservations are clearly marked as not connected until the relevant hotel data/API is provided.
- Editorial room/gallery imagery is a locally stored moodboard, not represented as a photograph of confirmed hotel amenities or available rooms.
- Staff sign-in and a protected responsive admin dashboard are available at `/admin/login` and `/admin`.
- The dashboard API reports employee counts from the database, and marks unimplemented rooms, reservation, attendance, and financial metrics as unavailable instead of inventing values.
- MySQL-backed rooms, reservations, payments, attendance, and chart series remain future phases. No demo financial data is shown.

## Run locally

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

### Backend

Install Python and MySQL, create a local database, then from the repository root:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
py -m pip install -r backend\requirements.txt
Copy-Item backend\.env.example backend\.env
```

Set the local database values in `backend\.env`, then run:

```powershell
py backend\manage.py migrate
py backend\manage.py createsuperuser
py backend\manage.py runserver
```

Generate a local secret with `py -c "import secrets; print(secrets.token_urlsafe(50))"` and put it in `DJANGO_SECRET_KEY`. The example value is a placeholder. The server refuses to start without an explicit secret when debug mode is off.

Use the superuser to sign in to `http://127.0.0.1:8000/admin/`, create staff accounts, and assign their hotel roles. The staff web sign-in is at `http://127.0.0.1:5173/admin/login`. Authentication and dashboard endpoints:

- `POST /api/auth/token/` — obtain access and refresh tokens with username/password.
- `POST /api/auth/token/refresh/` — refresh an access token.
- `GET /api/auth/me/` — authenticated user profile, role codes, and capabilities.
- `GET /api/admin/dashboard/overview/` — role-protected dashboard metrics and chart data readiness.

The API is served at `http://127.0.0.1:8000/`. The Vite development server prints its local URL when started. Do not commit the local `.env` file.

### Run backend tests without MySQL

The isolated SQLite test settings let the account and permission tests run before a MySQL server is configured:

```powershell
py backend\manage.py test apps.accounts --settings=config.test_settings
```

## Current scope

The repository has completed Phases 1–3 and is progressing through Phase 4. The Vite development server (`npm run dev` in `frontend`) can stay running while frontend changes are made; Vite refreshes the browser automatically. See [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md) for the remaining phased roadmap.
