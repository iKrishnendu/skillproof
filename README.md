# SkillProof

SkillProof is a developer portfolio platform that focuses on proof of work. Users create a profile, add projects with APIs and explanations, and share a public profile link.

**Architecture**

```mermaid
flowchart LR
  U[Browser] --> A[Next.js App Router]
  A -->|Client API calls| R[Next.js Route Handlers]
  R --> M[(MongoDB via Mongoose)]
  R --> S[SMTP Email Service]
```

**Route Groups**

- `(home)` public landing page at `/`
- `(auth)` authentication pages at `/login`, `/register`, `/forgot-password`, `/reset-password`
- `(dashboard)` private dashboard pages at `/dashboard/*` and project editor under `/project/*`
- `(public)` public profile pages at `/u/[username]`

**Data Models**

- `User`: name, email, username, password hash, reset token fields
- `Profile`: userId, name, username, email, headline, location, website, privacy flag, education, experience
- `Project`: profileId, name/title, description, tech stack, links, explanation, order, publish flag

**API Endpoints (Current vs Pending)**

| Method | Path | Purpose | Status |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Create user + profile, return JWT | Implemented |
| POST | `/api/auth/login` | Login and return JWT | Implemented |
| POST | `/api/auth/forgot-password` | Send reset link email | Implemented |
| POST | `/api/auth/reset-password` | Set new password by token | Implemented |
| GET | `/api/profile/me` | Get current user profile | Implemented |
| PATCH | `/api/profile` | Update profile, education, experience, privacy | Implemented |
| GET | `/api/projects` | List projects for current user | Implemented |
| POST | `/api/projects` | Create project | Implemented |
| GET | `/api/projects/[projectId]` | Get one project | Pending |
| PATCH | `/api/projects/[projectId]` | Update project, publish, reorder | Pending |
| DELETE | `/api/projects/[projectId]` | Delete project | Pending |
| GET | `/api/profile/[username]` | Public profile + published projects | Pending |

**Current End-to-End Flow (What Works Today)**

1. Register at `/register` and submit the form.
2. `POST /api/auth/register` creates `User` + `Profile`, returns a JWT.
3. JWT is stored in localStorage and attached to every API call as `Authorization: Bearer <token>`.
4. Dashboard loads profile and projects via `GET /api/profile/me` and `GET /api/projects`.
5. Profile settings, education, and experience save via `PATCH /api/profile`.
6. New project saves via `POST /api/projects`, then redirects to `/project/:id/edit`.
7. Public profile page at `/u/[username]` is wired to call `/api/profile/[username]`, but the API is not implemented yet.

**Environment Variables**

- `MONGODB_URI` required
- `JWT_SECRET` required
- `APP_URL` required for password reset links
- `SMTP_HOST` optional (required for forgot password emails)
- `SMTP_PORT` optional
- `SMTP_USER` optional
- `SMTP_PASS` optional
- `SMTP_FROM` optional

**Implementation Plan (Next Steps)**

1. Implement `/api/projects/[projectId]` GET, PATCH, DELETE to unlock edit, publish, reorder, and delete flows.
2. Implement `/api/profile/[username]` to return public profile data and only published projects, respecting `isPublic`.
3. Add route protection for dashboard pages using `middleware.ts` or server-side auth checks.
4. Add server-side validation for profile and project payloads with Zod schemas.
5. Add project markdown rendering for explanations in public profile (use `react-markdown`).
6. Add account features: change password, delete account, logout, and token expiry handling.
7. Add social login or remove unused social buttons until implemented.
8. Add tests for auth, profile, and project API flows.

**Local Development**

```bash
npm install
npm run dev
```
