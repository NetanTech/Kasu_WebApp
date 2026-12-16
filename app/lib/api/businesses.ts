import { apiRequest } from "./client";
import { getActiveBusinessId, setActiveBusinessId } from "./session";

export type Business = {
  id: string;
  name: string;
  sector: string | null;
  country: string;
  currency: string;
  created_at: string;
  opening_cash: string;
  opening_cash_as_of: string | null;
  role: string;
};

export async function listBusinesses(): Promise<Business[]> {
  return apiRequest<Business[]>("/v1/businesses", { auth: true });
}

export async function getBusiness(businessId: string): Promise<Business> {
  return apiRequest<Business>(`/v1/businesses/${businessId}`, { auth: true });
}

export async function createBusiness(input: {
  name: string;
  sector?: string | null;
  country?: string;
  currency?: string;
  opening_cash?: string;
  opening_cash_as_of?: string | null;
}): Promise<Business> {
  const business = await apiRequest<Business>("/v1/businesses", {
    method: "POST",
    auth: true,
    body: {
      name: input.name,
      sector: input.sector ?? null,
      country: input.country ?? "NG",
      currency: input.currency ?? "NGN",
      ...(input.opening_cash != null ? { opening_cash: input.opening_cash } : {}),
      ...(input.opening_cash_as_of !== undefined
        ? { opening_cash_as_of: input.opening_cash_as_of }
        : {}),
    },
  });
  setActiveBusinessId(business.id);
  return business;
}

export async function updateBusiness(
  businessId: string,
  input: {
    name?: string;
    sector?: string | null;
    opening_cash?: string;
    opening_cash_as_of?: string | null;
  },
): Promise<Business> {
  return apiRequest<Business>(`/v1/businesses/${businessId}`, {
    method: "PATCH",
    auth: true,
    body: input,
  });
}

/** Prefer the remembered business; otherwise the first membership. */
export async function resolveBusinessId(): Promise<string | null> {
  const remembered = getActiveBusinessId();
  const businesses = await listBusinesses();
  if (businesses.length === 0) return null;
  const match = remembered
    ? businesses.find((b) => b.id === remembered)
    : undefined;
  const chosen = match ?? businesses[0];
  setActiveBusinessId(chosen.id);
  return chosen.id;
}
