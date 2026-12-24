# Velvet & Stone Hotel — Project Context

This file is the concise source of truth for future implementation work. Read it before changing the project instead of relying on the original long-form prompt.

## Product

Build a responsive, commercially presentable hotel website and hotel management system for **Velvet & Stone Hotel**, tagline **“Where Elegance Meets Comfort.”** The public visitor website and secure staff portal share one Django REST API and MySQL database.

## Design and assets

- Premium, calm hospitality design. Palette: charcoal `#172329`, champagne gold `#D8C2A0`, warm ivory `#F5F0E8`, stone grey `#8A8F91`, white, and dark text `#202A2E`.
- Visitor site: elegant typography, spacious layouts, clear booking actions, responsive navigation and room cards.
- Admin: restrained sidebar/top bar, legible tables and forms, helpful empty/loading/error states, responsive charts and controls.
- Avoid generic dashboard templates, excessive gradients/animation, fake data presented as real, and non-functional controls.
- `frontend/public/images/hotel-exterior.png` is the supplied hotel exterior image for the public home-page hero.
- `frontend/public/images/velvet-stone-logo.png` is the supplied brand logo.
- `frontend/public/design-references/visitor-homepage-concept.png` preserves the supplied visitor-site UI reference; treat it as a visual reference, not production page content.

## Technology and architecture

- Frontend: JavaScript ES modules, React, Vite, Tailwind CSS, React Router, Axios, React Hook Form, React Hot Toast, Lucide React, and Recharts.
- Backend: Python, Django, Django REST Framework, Django auth/permissions, and Django ORM.
- Database: MySQL. Keep credentials and hotel-specific configuration in environment variables/settings, never source code.
- REST API separates the React client from Django. Organize frontend by components/pages/services and backend by domain apps with models, serializers, views, permissions, and business logic.
- Use Decimal values for money, timezone-aware dates, database constraints/indexes, transactions for booking/payment/check-in/out, and server-side validation.

## Planned domain model

Users/roles, departments/employees, floors/room categories/rooms/facilities, guests/reservations/reserved rooms, payments/invoices, shifts/attendance/duties, housekeeping/checklists, maintenance, expenses, gallery/reviews, notifications, audit logs, and hotel settings. Keep related records normalized with explicit foreign keys and enforce reservation overlap rules server-side. Calculate availability from reservation date ranges/statuses, not only a room's current status.

## Required product capabilities

### Public site

Home, About, Rooms & Suites, Room Details, Facilities, Gallery, Contact, and Booking. The home page includes the provided hero image, room search (dates/guests/rooms), featured rooms, hotel introduction, facilities, gallery, reviews, location/contact, and footer. Visitors may submit booking requests, but display a reservation as confirmed only after the configured hotel confirmation process completes. Support booking source tracking (web, phone, WhatsApp, walk-in, agency).

### Staff portal

Role-based dashboard and modules for room/floor management; guests and reservations; availability, approval, check-in/out; billing, payments, invoices; employees, shifts, attendance, duties, and restricted payroll; housekeeping/inspection; maintenance; reports/exports; notifications; and configurable hotel settings. Main Admin, Manager, Receptionist, Housekeeping Supervisor/Employee, and Accounts roles must be enforced by APIs as well as UI.

Show dashboard statistics and Recharts analytics from database records. Demo records, if added, must be explicitly identified and kept out of real financial reporting. Optional email/WhatsApp integrations must report honestly when not configured. Never store payment card details.

## Phased delivery

1. Architecture, Django/React setup, MySQL configuration.
2. Models, authentication, roles, permissions.
3. Public website and responsive design.
4. Admin dashboard, statistics, charts.
5. Floors, rooms, facilities, pricing.
6. Reservations, guests, availability, calendar.
7. Check-in/out, payments, invoices.
8. Employees, attendance, shifts, payroll.
9. Housekeeping, duties, maintenance.
10. Reports, exports, notifications, settings.
11. Tests, security/performance review, deployment preparation.

Finish each phase with implementation summary, changed files, run/test instructions, and remaining issues. Test key flows end-to-end, including reservation conflicts and role access.

### Phase 2 implementation status

- `backend/apps/accounts/` provides a custom Django user, hotel roles, named capabilities, and a minimal employee profile without salary data.
- Built-in hotel roles and capability assignments are seeded by a data migration; role assignment is managed by trusted administrators in Django admin.
- API authentication uses short-lived JWT access tokens and refresh tokens. `GET /api/auth/me/` exposes the signed-in user's roles and capabilities.
- API views can require a named capability through the shared `HasCapability` permission class. Unauthenticated users, inactive accounts, and unassigned roles fail closed.
- Run isolated account tests with `py backend/manage.py test apps.accounts --settings=config.test_settings`.
- Set a unique secret and configure MySQL through `backend/.env` before normal runserver/migration use. Do not deploy the example environment values.

### Phase 3 implementation status

- The React public website is routed at `/`, `/about`, `/rooms`, `/facilities`, `/gallery`, `/contact`, and `/book`.
- Responsive navigation, date/guest search, room-preview cards, accessible local forms, contact placeholders, gallery, story, and facilities preview are implemented.
- `frontend/public/images/editorial-*.jpg` are locally cached editorial moodboard images. Only the supplied hotel exterior is represented as the hotel's actual property image; the other visuals are clearly presented as illustrative.
- Hotel address, phone, email, confirmed amenities, live rooms/rates/availability, and booking/contact API are not configured. Public pages explicitly say these details are unavailable; forms validate only in the browser and do not send/store enquiries. No reservation is claimed as confirmed.
- Start the continuous Vite development server from `frontend` with `npm run dev`. The default URL is `http://127.0.0.1:5173/`; hot module reload updates the open browser as code changes.

### Phase 4 implementation status

- Staff portal routes: `/admin/login` and protected `/admin`. JWTs are kept in tab-scoped `sessionStorage`; staff API requests include the access token and refresh expired access tokens.
- `GET /api/admin/dashboard/overview/` requires authentication and the `dashboard.view` capability. It reads employee count from `EmployeeProfile`; other room, reservation, attendance, and financial metrics explicitly have `null` values and `not_configured` status until their domain models are implemented.
- Analytics panels wait for real records. The dashboard does not display fabricated chart points, demo revenue, or fake activity.
- Only workspace modules that are implemented are navigable. Room management is Phase 5; reservations Phase 6; financial records Phase 7; staff attendance Phase 8; housekeeping Phase 9; reports/settings Phase 10.
- Validate API roles/dashboard with `py backend/manage.py test apps.accounts --settings=config.test_settings`.
- Run `npm run dev` in `frontend` for persistent Vite hot reload. Admin API sign-in/metrics require a migrated database and a staff account with a dashboard-enabled role.

## Phase 1 architecture

```text
frontend/
  public/images/                 # supplied hotel image and logo
  public/design-references/      # supplied design reference
  src/
    components/
    pages/
    services/
    App.jsx
backend/
  config/                        # Django settings and URL/ASGI/WSGI entry points
  apps/                           # domain apps added in Phase 2+
  manage.py
  requirements.txt
  .env.example
README.md
PROJECT_CONTEXT.md
```

## Local setup

Requirements: Node.js/npm, Python, and a running MySQL server/database.

1. Frontend: `cd frontend`, `npm install`, `npm run dev`.
2. Backend: from the project root, `py -m venv .venv`, activate `.venv`, `py -m pip install -r backend/requirements.txt`, copy `backend/.env.example` to `backend/.env`, fill in local MySQL settings, then run `py backend/manage.py migrate` and `py backend/manage.py runserver`.
3. Do not commit `.env`, secrets, uploaded media, or local virtual environments.

Phases 1–3 establish the project foundation, staff authentication/roles, and public visitor website. Phase 4 adds the protected operations workspace and a truthful data-backed dashboard shell. Real room/booking/finance analytics depend on the operational models in their later phases.
