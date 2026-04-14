# Proposal: Use Login/Register APIs

What

- Update the frontend authentication flow to call the backend `/auth/register` and `/auth/login` APIs.
- Persist and use the returned JWT for authenticated requests and route protection.

Why

- The backend now exposes `POST /auth/register` and `POST /auth/login` returning a JWT on success; the frontend must integrate these endpoints to authenticate users and protect routes.
- Centralizing auth with JWT aligns the frontend with the backend's auth contract and enables protected resources.

Scope

- Update `RegisterForm` and `LoginForm` to call the backend APIs.
- Add an `auth` service for API calls and token storage.
- Add an `AuthProvider` (React context) to expose auth state and helpers (`login`, `logout`, `getToken`).
- Protect protected routes (redirect unauthenticated users to login).

Out of scope

- Refresh-token implementation or server-side changes.
- Backend changes (already provided).

Acceptance criteria

- User can register and log in via the existing UI components.
- After login, a JWT is stored and attached to subsequent API requests using the `Authorization: Bearer <token>` header.
- Protected routes show authenticated content when logged in and redirect to login when not.
