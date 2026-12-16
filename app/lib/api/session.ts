const ACCESS_KEY = "kasu_access_token";
const REFRESH_KEY = "kasu_refresh_token";
const BUSINESS_KEY = "kasu_business_id";

export type Tokens = {
  access_token: string;
  refresh_token: string;
};

export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ACCESS_KEY);
}

export function getRefreshToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(REFRESH_KEY);
}

export function setTokens(tokens: Tokens): void {
  localStorage.setItem(ACCESS_KEY, tokens.access_token);
  localStorage.setItem(REFRESH_KEY, tokens.refresh_token);
}

export function getActiveBusinessId(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(BUSINESS_KEY);
}

export function setActiveBusinessId(id: string): void {
  localStorage.setItem(BUSINESS_KEY, id);
}

export function clearTokens(): void {
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
  localStorage.removeItem(BUSINESS_KEY);
}
