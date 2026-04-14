# Tasks: Implement Login/Register API Integration

1. [x] Create `src/services/auth.ts` (implementation)
   - Implement `const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000'`.
   - Export `async function register({ email, name, password })` that POSTs to `${API_BASE}/auth/register` and returns the result or throws an error.
   - Export `async function login({ email, password })` that POSTs to `${API_BASE}/auth/login` and returns the token on success.
   - Implement token helpers: `setToken(token)`, `getToken()`, `clearToken()` (use `localStorage`).
   - Implement `authFetch(input, init)` to add `Authorization: Bearer <token>` header when token exists.

2. [x] Add `src/contexts/AuthContext.tsx` (implementation)
   - Create `AuthContext` and `AuthProvider`.
   - Provider reads token from storage on mount; exposes `login`, `register`, `logout`, `token`, and `user`.
   - `login` calls `auth.login`, stores token, updates state, and returns success/failure.

3. [x] Update `src/LoginForm.tsx`
   - Import `useAuth()` from the new context and call `login()` on submit.
   - On success, redirect to home or protected page.
   - Show API errors to the user.

4. [x] Update `src/RegisterForm.tsx`
   - Call `register()` from `auth` service; on success either show message and redirect to login, or auto-login by calling `login()`.
   - Validate required fields before calling API.

5. [x] Wrap app with provider and protect routes
   - In `src/main.tsx` or `src/App.tsx`, wrap the app in `AuthProvider`.
   - Add a small `RequireAuth` component to guard protected routes; redirect unauthenticated users to login.

6. [x] Remove any dev-console logging of auth headers
   - Search for console logs exposing authorization headers and remove them (e.g., `middleware` logs in backend are fine there; frontend should not log tokens).

7. Add tests (optional)
   - Unit tests for `src/services/auth.ts` mocking fetch.
   - Component tests for `LoginForm`/`RegisterForm` flows (mocking `AuthContext`).

8. Documentation
   - Update `README.md` with environment variable `VITE_API_URL` usage and run steps.

Acceptance criteria per task

- Forms call backend endpoints and behave correctly on success/failure.
- Token is stored and used for authFetch requests.
- Protected routes only accessible when logged in.

Notes

- If the backend returns different error shapes, adjust error parsing in `auth.ts` accordingly.
- If you prefer `sessionStorage` or cookies for token storage, update design and tasks accordingly.
