const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";

type LoginResponse = { token: string };

async function request(path: string, init?: RequestInit) {
  const res = await fetch(`${API_BASE}${path}`, init);
  const text = await res.text();
  try {
    const json = text ? JSON.parse(text) : null;
    if (!res.ok) throw json || { message: res.statusText };
    return json;
  } catch (e) {
    if (!res.ok) throw { message: res.statusText };
    return null;
  }
}

export async function register({
  email,
  name,
  password,
}: {
  email: string;
  name: string;
  password: string;
}) {
  return await request("/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, name, password }),
  });
}

export async function login({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  const data = await request("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return (data as LoginResponse).token;
}

const TOKEN_KEY = "auth_token";

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export async function authFetch(input: RequestInfo, init: RequestInit = {}) {
  const token = getToken();
  const headers = new Headers(init.headers || {});
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const merged = { ...init, headers };
  const res = await fetch(input, merged);
  if (!res.ok) {
    const txt = await res.text();
    let err;
    try {
      err = txt ? JSON.parse(txt) : { message: res.statusText };
    } catch {
      err = { message: txt || res.statusText };
    }
    throw err;
  }
  return res.json();
}

export function decodeToken(token: string | null) {
  if (!token) return null;
  try {
    const payload = token.split(".")[1];
    const decoded = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(decodeURIComponent(escape(decoded)));
  } catch {
    return null;
  }
}

export default {
  register,
  login,
  setToken,
  getToken,
  clearToken,
  authFetch,
  decodeToken,
};
