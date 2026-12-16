import { listBusinesses } from "./businesses";
import { apiRequest } from "./client";
import { clearTokens, setActiveBusinessId, setTokens, type Tokens } from "./session";

export type User = {
  id: string;
  email: string;
  full_name: string;
  phone: string | null;
  created_at: string;
};

export async function register(input: {
  email: string;
  password: string;
  full_name: string;
  phone?: string | null;
}): Promise<Tokens> {
  const tokens = await apiRequest<Tokens>("/v1/auth/register", {
    method: "POST",
    body: input,
  });
  setTokens(tokens);
  return tokens;
}

export async function login(input: {
  email: string;
  password: string;
}): Promise<Tokens> {
  const tokens = await apiRequest<Tokens>("/v1/auth/login", {
    method: "POST",
    body: input,
  });
  setTokens(tokens);
  return tokens;
}

export async function me(): Promise<User> {
  return apiRequest<User>("/v1/auth/me", { auth: true });
}

export function logout(): void {
  clearTokens();
}

/** After login/register: onboarding if no business yet, else dashboard. */
export async function routeAfterAuth(): Promise<"/onboarding" | "/dashboard"> {
  const businesses = await listBusinesses();
  if (businesses.length === 0) return "/onboarding";
  setActiveBusinessId(businesses[0].id);
  return "/dashboard";
}
