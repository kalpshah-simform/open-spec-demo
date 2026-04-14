# Design: Integrate Login/Register APIs

API contract

- POST /auth/register
  - Request body: `{ email, password, name? }`
  - Success: `201` with `{ message: "User registered successfully." }`
  - Errors: `400` for missing fields, `409` for duplicate email

- POST /auth/login
  - Request body: `{ email, password }`
  - Success: `200` with `{ token: "<JWT>" }`
  - Errors: `400` for missing fields, `401` for invalid credentials

Frontend architecture

- `src/services/auth.ts` (new): centralized API functions:
  - `register({ email, name, password })`
  - `login({ email, password })` -> returns token
  - `setToken(token)`, `getToken()`, `clearToken()` (uses `localStorage`)
  - `authFetch(input, init?)` wrapper that injects `Authorization` header when token exists

- `src/contexts/AuthContext.tsx` (new): React context + provider exposing:
  - `user` (decoded or minimal info), `token`, `login(email,password)`, `register(...)`, `logout()`
  - On provider mount, read token from storage and set auth state; optionally decode token for `user` fields

- Component updates:
  - `src/LoginForm.tsx`: call `auth.login()`, on success store token and navigate to protected area
  - `src/RegisterForm.tsx`: call `auth.register()`, optionally auto-login after registration
  - `src/App.tsx` or routing layer: wrap routes with `AuthProvider` and protect routes by checking `token` or `user`

Error handling & UX

- Surface validation errors from the API to the user (email in use, invalid credentials).
- Disable submit button while awaiting response; show inline error messages.

Environment config

- Use `import.meta.env.VITE_API_URL` as the base URL for API calls. Default to `http://localhost:3000` if unset.

Security notes

- Store token in `localStorage` for simplicity; note XSS risks — document tradeoffs.
- Do not log auth headers in production.

Testing

- Add unit tests for `auth` service (mock fetch) and basic integration tests for `LoginForm`/`RegisterForm` flows (optional).
