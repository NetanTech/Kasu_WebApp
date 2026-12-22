import { apiRequest } from "./client";
import { resolveBusinessId } from "./businesses";

/** One customer from GET /analytics/customers. Money fields are decimal strings. */
export type CustomerRow = {
  customer_id: string | null;
  name: string;
  revenue: string;
  share_pct: string | null;
  purchases: number;
  owing: string;
  is_new: boolean;
};

export type CustomersView = {
  currency: string;
  summary: {
    active_customers: number;
    new_customers: number;
    returning_customers: number;
    dormant_customers: number;
    average_spend: string | null;
    total_owed_by_customers: string;
    sales_with_customer_pct: string | null;
  };
  top_customers: CustomerRow[];
  confidence: { level: string; reasons: string[] };
};

export async function fetchCustomers(): Promise<CustomersView> {
  const id = await resolveBusinessId();
  if (!id) throw new Error("No business selected. Finish onboarding first.");
  return apiRequest<CustomersView>(`/v1/businesses/${id}/analytics/customers`, {
    auth: true,
  });
}
