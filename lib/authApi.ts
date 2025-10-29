export interface User {
  id: string | number;
  login: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://localhost:8001/api";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${BASE_URL}${path}`;
  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
    cache: "no-store",
  });

  const text = await res.text();
  let data: unknown;
  try {
    data = text ? JSON.parse(text) : ({} as unknown);
  } catch {
    data = { message: text } as unknown;
  }

  if (!res.ok) {
    const message = (data as { message?: string })?.message || "Ошибка сервера";
    throw new Error(message);
  }
  return data as T;
}

export const authApi = {
  register: (body: { login: string; email: string; password: string }) =>
    request<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  login: (body: { email: string; password: string }) =>
    request<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  me: (token: string) =>
    request<User>("/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    }),
};
