import { apiBaseUrl } from "./config";
import { clearTokens, getAccessToken, getRefreshToken, setTokens } from "./session";

export class ApiError extends Error {
  status: number;
  body: unknown;

  constructor(status: number, message: string, body: unknown = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

type RequestOptions = {
  method?: string;
  body?: unknown;
  token?: string | null;
  auth?: boolean;
};

function detailMessage(body: unknown, fallback: string): string {
  if (!body || typeof body !== "object") return fallback;
  const detail = (body as { detail?: unknown }).detail;
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail) && detail[0] && typeof detail[0] === "object") {
    const first = detail[0] as { msg?: string };
    if (typeof first.msg === "string") return first.msg;
  }
  return fallback;
}

async function parseBody(res: Response): Promise<unknown> {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

async function refreshAccessToken(): Promise<string | null> {
  const refresh = getRefreshToken();
  if (!refresh) return null;
  const res = await fetch(`${apiBaseUrl()}/v1/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh_token: refresh }),
  });
  const body = await parseBody(res);
  if (!res.ok) {
    clearTokens();
    return null;
  }
  const tokens = body as { access_token: string; refresh_token: string };
  setTokens(tokens);
  return tokens.access_token;
}

export async function apiRequest<T>(
  path: string,
  { method = "GET", body, token, auth = false }: RequestOptions = {},
): Promise<T> {
  const headers: Record<string, string> = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";

  let access = token;
  if (auth && access === undefined) access = getAccessToken();
  if (access) headers.Authorization = `Bearer ${access}`;

  const send = () =>
    fetch(`${apiBaseUrl()}${path.startsWith("/") ? path : `/${path}`}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });

  let res = await send();
  if (res.status === 401 && auth && token === undefined) {
    const next = await refreshAccessToken();
    if (next) {
      headers.Authorization = `Bearer ${next}`;
      res = await send();
    }
  }

  const parsed = await parseBody(res);
  if (!res.ok) {
    throw new ApiError(res.status, detailMessage(parsed, res.statusText), parsed);
  }
  return parsed as T;
}

/** Multipart upload. The browser sets the Content-Type boundary. */
export async function apiUpload<T>(path: string, form: FormData): Promise<T> {
  const headers: Record<string, string> = {};
  let access = getAccessToken();
  if (access) headers.Authorization = `Bearer ${access}`;

  const send = () =>
    fetch(`${apiBaseUrl()}${path.startsWith("/") ? path : `/${path}`}`, {
      method: "POST",
      headers,
      body: form,
    });

  let res = await send();
  if (res.status === 401) {
    const next = await refreshAccessToken();
    if (next) {
      headers.Authorization = `Bearer ${next}`;
      res = await send();
    }
  }

  const parsed = await parseBody(res);
  if (!res.ok) {
    throw new ApiError(res.status, detailMessage(parsed, res.statusText), parsed);
  }
  return parsed as T;
}

function downloadName(disposition: string | null, fallback: string): string {
  const match = disposition?.match(/filename="([^"]+)"/);
  return match?.[1] || fallback;
}

/** Authenticated file download. The API returns the file as an attachment. */
export async function apiDownload(path: string, fallbackName: string): Promise<void> {
  const headers: Record<string, string> = {};
  let access = getAccessToken();
  if (access) headers.Authorization = `Bearer ${access}`;

  const send = () =>
    fetch(`${apiBaseUrl()}${path.startsWith("/") ? path : `/${path}`}`, { headers });

  let res = await send();
  if (res.status === 401) {
    const next = await refreshAccessToken();
    if (next) {
      headers.Authorization = `Bearer ${next}`;
      res = await send();
    }
  }

  if (!res.ok) {
    const parsed = await parseBody(res);
    throw new ApiError(res.status, detailMessage(parsed, res.statusText), parsed);
  }

  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = downloadName(res.headers.get("Content-Disposition"), fallbackName);
  link.click();
  URL.revokeObjectURL(url);
}
