# EduConnect

> **Browser preview:** [EduConnect student-support preview](https://alishah1029384756.github.io/AliShah1029384756/demos/educonnect/) — standalone interactive sample-data demo; authentication, email and backend are not connected.


![Type](https://img.shields.io/badge/Type-Full--Stack%20Web%20Application-0ea5e9)
![Domain](https://img.shields.io/badge/Domain-Education%20Support-16a34a)
![Status](https://img.shields.io/badge/Status-Prototype%20%7C%20Source%20Reviewed-f59e0b)

Student support platform focused on forum discussion, counseling workflows, resource access, and academic progress visibility.

**Project maintainer:** [Syed Muhammad Ali Naqvi](https://github.com/AliShah1029384756), **FAST-NUCES BSCS graduate (2022–2026)**. This repository is part of my software engineering and EdTech portfolio. See the [project case study](https://alishah1029384756.github.io/AliShah1029384756/projects/educonnect.html) and [professional portfolio](https://alishah1029384756.github.io/AliShah1029384756/).

## Open This First

1. `app.js` - Application bootstrap and middleware registration
2. `routes/` - Route-level feature boundaries
3. `controllers/` - Business workflow handlers
4. `middleware/` - Auth, validation, and security checks

## Project Overview

EduConnect is designed to centralize student support functions that are usually split across disconnected systems. It combines communication, counseling, learning resources, and profile-level progress context in one platform.

## Problem Statement

Student support operations are often fragmented:
- community discussion in one place
- counseling coordination in another
- resource tracking in separate channels

EduConnect addresses this by providing a unified, role-aware workflow for students and platform administrators.

## Core Features

1. Authentication and role-handling prototype
2. Forum and community routes
3. Counseling request workflow
4. Resource discovery and bookmarking
5. Progress tracker and summary endpoints
6. Profile management and image upload
7. Admin monitoring endpoints

These are source-present workflow areas, not evidence of complete persistence, production security or successful end-to-end operation.

## Tech Stack

- Backend: Node.js, Express.js
- Data storage: process-local in-memory arrays/maps; feature records are not persisted to MongoDB.
- Frontend: HTML, CSS, JavaScript (served via Express)
- Security-related dependencies: Helmet, rate limiting, Mongo sanitization, XSS-clean and HPP are declared; their presence does not establish production security.
- Utilities: JWT, bcryptjs, nodemailer (declared; email sending is not implemented), multer

## Architecture Snapshot

- `app.js` initializes middleware, routes, and DB connectivity
- `routes/` maps endpoints by feature area
- `controllers/` contains request-level business logic
- `middleware/` enforces auth/security boundaries
- `utils/` stores reusable helper functions

## Setup and Run

```bash
npm install
```

Copy `.env.example` to `.env`, set a unique `JWT_SECRET` of at least 32 characters, and set `PORT=5000`. To bootstrap an initial administrator, set both `EDUCONNECT_ADMIN_EMAIL` and a unique `EDUCONNECT_ADMIN_PASSWORD` of at least 12 characters. `MONGODB_URI` may be configured for the connection attempt, but feature controllers currently use the in-memory store rather than MongoDB-backed models.

Start the local server:

```bash
npm run dev
```

Or use the production start script:

```bash
npm start
```

Open `http://localhost:5000`. **Important:** feature data is process-local and resets on restart; do not use real student/counseling data.

## Health Check Endpoint

- `GET /health`

## Folder Structure

```text
EduConnect/
|- app.js
|- config/
|- controllers/
|- middleware/
|- public/
|- routes/
|- utils/
|- .env.example
```

## Screenshots and Demo

- Portfolio case-study page: https://alishah1029384756.github.io/AliShah1029384756/projects/educonnect.html

## Outcomes and Learning

- Practical full-stack architecture with modular route/controller flow
- Security middleware layering for student-facing platform hardening
- Workflow-first feature design for education support use-cases

## Status and readiness

- Current state: Full-stack learning/prototype codebase; source reviewed.
- Feature data uses in-memory arrays/maps and resets when the server process restarts; the configured Mongoose connection is not used by feature controllers for persistence.
- Important security and workflow gaps remain; this project is **not production-ready for real student or counseling data**. The hard-coded admin account, public counselor self-registration and JWT fallback have been addressed in the security remediation branch; persistence, authorization coverage, uploads, email/reset flow and other gaps still require work.
- Automated security-policy and authentication API integration tests are now present; see the verification update below.
- Production backend deployment and end-to-end runtime verification are not established.

## Security Notes

- Keep all credentials in `.env` or the deployment secret store; never commit real secrets.
- Configure a strong `JWT_SECRET` (32+ characters) before startup.
- Configure both `EDUCONNECT_ADMIN_EMAIL` and `EDUCONNECT_ADMIN_PASSWORD` to bootstrap the first administrator; do not reuse demo credentials.
- Public registration creates student accounts only; an authenticated administrator grants counselor access.

## Useful References

- [Express.js Guide](https://expressjs.com/) - Routing and middleware reference
- [Mongoose Docs](https://mongoosejs.com/docs/) - Schema, model, and query reference
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) - Authentication and session security guidance
- [Node.js Docs](https://nodejs.org/en/docs) - Runtime and standard library reference

## License and Contact

- License: No standalone LICENSE file was found in the source review; no license grant is asserted here.
- Maintainer: Syed Muhammad Ali Naqvi
- GitHub: https://github.com/AliShah1029384756

## Portfolio Directory

- **Projects and case studies:** https://alishah1029384756.github.io/AliShah1029384756/projects.html
- **Interactive demos gallery:** https://alishah1029384756.github.io/AliShah1029384756/demos/


## Source audit correction (23 Dec 2026)

The source audit has clarified several important implementation boundaries that were not explicit enough in the earlier README:

- `app.js` attempts a Mongoose connection when `MONGODB_URI` is configured, but feature controllers import `db` from `utils/store.js`. That module contains in-memory arrays/maps; no Mongoose models or database-backed feature queries were found. **Users, posts, sessions, bookmarks and tracker entries are not persisted in MongoDB and reset when the process restarts.**
- Authentication uses bcryptjs and JWT bearer tokens (8-hour expiry). The server now refuses to start unless `JWT_SECRET` is configured with at least 32 characters; signing and verification no longer use a hard-coded fallback.
- Public signup now assigns the `student` role only. Counselor/admin access must be granted by an administrator. The hard-coded demo administrator has been removed; an initial admin is created only when both `EDUCONNECT_ADMIN_EMAIL` and `EDUCONNECT_ADMIN_PASSWORD` are configured.
- Nodemailer is declared but no transporter/send operation exists. Mail routes/controllers return placeholder messages. Forgot-password creates a process-local reset token but neither returns nor emails it, while the UI claims a reset link was sent.
- Multer limits uploads to 5 MB but does not validate MIME/content type; uploads are stored in the publicly served `public/uploads` directory.
- CORS is configured without an explicit origin allowlist. Some frontend modules render content through `innerHTML`; perform a complete output-encoding review.
- Admin UI offers role value `user`, while the backend accepts only `student`, `counselor`, and `admin`.
- `npm test` is a placeholder that exits with “no test specified”; no automated test suite was found.
- GitHub Pages demo is disconnected sample data, not the backend. Production API deployment is not established.

### API overview

| Feature | Routes |
|---|---|
| Auth | POST `/api/auth/signup`, `/signin`, `/forgot-password`, `/reset-password`; GET `/check-token` |
| Forum | GET `/api/forum/all`; POST `/api/forum`; DELETE `/api/forum/:id` |
| Counseling | GET/POST `/api/counseling`; PUT/DELETE `/api/counseling/:id` |
| Profile | GET/PUT `/api/profile`; POST `/api/profile/upload` |
| Resources | GET `/api/resources`, `/bookmarks`; POST `/bookmark/:id` |
| Tracker | GET/POST `/api/tracker`; GET `/api/tracker/summary` |
| Admin | GET `/api/admin/dashboard`, `/users`, `/sessions`; PUT `/users/:id/role`; DELETE `/users/:id` |
| Mail placeholders | POST `/api/mail/confirm-session`, `/api/mail/reset-password` |
| Health | GET `/health` |

### Verified dependencies

Express ^4.21.2; Mongoose ^7.8.7; bcryptjs ^2.4.3; jsonwebtoken ^9.0.0; express-async-handler ^1.2.0; dotenv ^16.5.0; helmet ^8.1.0; express-rate-limit ^7.5.0; express-mongo-sanitize ^2.2.0; xss-clean ^0.1.4; hpp ^0.2.3; cors ^2.8.5; cookie-parser ^1.4.7; multer ^1.4.5-lts.2; nodemailer ^6.9.1; nodemon ^3.1.10. Frontend: HTML/CSS/vanilla JS and Bootstrap 5.3.0 CDN. These are package declarations; Nodemailer is not functionally integrated.

### Security and readiness

This is a learning/prototype project, not production-ready student-data software. Priority gaps: in-memory feature store, previous JWT fallback, hard-coded admin credentials and counselor self-registration (addressed on the security branch), incomplete password-reset/email, broad CORS, missing upload content validation, authorization/privacy review, frontend XSS review, and absent automated tests.

### Local setup

```bash
git clone https://github.com/AliShah1029384756/EduConnect.git
cd EduConnect
npm install
```

Copy `.env.example` to `.env`, set `PORT=5000`, a real `MONGODB_URI` if needed, a strong `JWT_SECRET`, and `NODE_ENV=development`. Start with `npm run dev` or `npm start`; open `http://localhost:5000`. Note that feature data still uses the in-memory store.

**Verification:** Source reviewed; no runtime/API/security/mobile QA was run in this documentation pass. No standalone LICENSE file was found in the inspected root. Exact solo/team contribution should be confirmed before formal CV/interview claims.


## Automated verification update — 25 December 2026

- Added `tests/authApi.integration.test.js` using Node's built-in test runner, Express and the real `/api/auth` routes.
- HTTP tests cover privileged-role injection during signup, missing required fields, duplicate email, incorrect-password signin, JWT verification and `/check-token`.
- Added GitHub Actions CI at `.github/workflows/backend-tests.yml`.
- GitHub Actions completed successfully: **10/10 tests passed** (5 HTTP/API integration tests and 5 security-policy unit tests).
- Tests use the prototype's in-memory store; they do not prove durable database persistence, email/reset delivery, upload safety, complete authorization, production CORS or deployment readiness.
