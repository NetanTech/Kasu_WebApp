import { apiRequest } from "./client";
import { resolveBusinessId } from "./businesses";

export type Settlement = "paid" | "credit";

export type Transaction = {
  id: string;
  kind: string;
  status: string;
  settlement: Settlement;
  occurred_on: string;
  amount_minor: number;
  amount?: string | number;
  currency: string;
  quantity: string | null;
  unit: string | null;
  product_id: string | null;
  product_name: string | null;
  counterparty_id: string | null;
  counterparty_name: string | null;
  description: string | null;
  category: string | null;
  channel: string | null;
  location: string | null;
  occurred_time: string | null;
  created_at: string;
};

export type TransactionPage = {
  items: Transaction[];
  total: number;
  limit: number;
  offset: number;
};

export type CreateSaleInput = {
  occurred_on: string;
  amount: string;
  quantity?: string;
  unit?: string;
  product_name: string;
  counterparty_name?: string;
  settlement?: Settlement;
  description?: string;
};

export function transactionAmountNaira(txn: Transaction): number {
  if (txn.amount != null && txn.amount !== "") {
    const n = Number(txn.amount);
    if (Number.isFinite(n)) return n;
  }
  return txn.amount_minor / 100;
}

async function businessPath(suffix = ""): Promise<string> {
  const id = await resolveBusinessId();
  if (!id) throw new Error("No business selected. Finish onboarding first.");
  return `/v1/businesses/${id}${suffix}`;
}

export async function listSales(options?: {
  limit?: number;
  offset?: number;
  start?: string;
  end?: string;
}): Promise<TransactionPage> {
  const path = await businessPath("/transactions");
  const params = new URLSearchParams();
  params.append("kind", "sale");
  if (options?.limit != null) params.set("limit", String(options.limit));
  if (options?.offset != null) params.set("offset", String(options.offset));
  if (options?.start) params.set("start", options.start);
  if (options?.end) params.set("end", options.end);
  return apiRequest<TransactionPage>(`${path}?${params}`, { auth: true });
}

/** Count live records of one kind. The page total is independent of the item limit. */
export async function countTransactions(kind: string): Promise<number> {
  const path = await businessPath("/transactions");
  const params = new URLSearchParams({ kind, limit: "1" });
  const page = await apiRequest<TransactionPage>(`${path}?${params}`, { auth: true });
  return page.total;
}

export async function createSale(input: CreateSaleInput): Promise<Transaction> {
  const path = await businessPath("/transactions");
  return apiRequest<Transaction>(path, {
    method: "POST",
    auth: true,
    body: {
      kind: "sale",
      occurred_on: input.occurred_on,
      amount: input.amount,
      quantity: input.quantity ? input.quantity : undefined,
      unit: input.unit || undefined,
      product_name: input.product_name,
      product_is_new: false,
      counterparty_name: input.counterparty_name || undefined,
      settlement: input.settlement ?? "paid",
      description: input.description || undefined,
    },
  });
}

export type ProductPerformance = {
  currency: string;
  products: Array<{
    product_id: string | null;
    name: string;
    revenue: string;
    previous_revenue: string;
    quantity_sold: string | null;
    sales_count: number;
    gross_profit: string | null;
    gross_margin_pct: string | null;
    revenue_change_pct: string | null;
  }>;
};

export async function fetchProductPerformance(range?: {
  start?: string;
  end?: string;
}): Promise<ProductPerformance> {
  const path = await businessPath("/analytics/products");
  const params = new URLSearchParams();
  if (range?.start) params.set("start", range.start);
  if (range?.end) params.set("end", range.end);
  const query = params.toString();
  return apiRequest<ProductPerformance>(query ? `${path}?${query}` : path, {
    auth: true,
  });
}

export type OverviewLite = {
  currency: string;
  revenue: { value: string; basis: string };
  change_vs_previous_pct: { revenue: string | null };
  data: { transactions: number };
};

export async function fetchSalesOverview(range?: {
  start?: string;
  end?: string;
}): Promise<OverviewLite> {
  const path = await businessPath("/analytics/overview");
  const params = new URLSearchParams();
  if (range?.start) params.set("start", range.start);
  if (range?.end) params.set("end", range.end);
  const query = params.toString();
  return apiRequest<OverviewLite>(query ? `${path}?${query}` : path, { auth: true });
}
