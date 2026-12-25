import { apiRequest } from "./client";
import { resolveBusinessId } from "./businesses";
import type { Transaction, TransactionPage } from "./transactions";

export type InventoryStatus =
  | "out_of_stock"
  | "low"
  | "ok"
  | "slow"
  | "dead"
  | "unknown";

export type InventoryProduct = {
  product_id: string;
  name: string;
  unit: string | null;
  estimated_on_hand: string;
  estimated_value: string;
  average_cost: string | null;
  last_purchase_unit_cost: string | null;
  sold_in_window: string;
  daily_sales_rate: string;
  estimated_days_left: string | null;
  status: InventoryStatus;
  movement: "fast" | "normal" | "slow" | "none";
  last_sale: string | null;
  last_purchase: string | null;
  last_counted_on: string | null;
  stock_basis: "known" | "estimated";
  reorder: {
    suggested_quantity: string;
    estimated_cost: string | null;
    covers_days: number;
  } | null;
};

export type InventoryView = {
  currency: string;
  as_of: string;
  window_days: number;
  summary: {
    estimated_inventory_value: string;
    dead_stock_value: string;
    dead_stock_share_pct: string | null;
    days_of_inventory: string | null;
    products_tracked: number;
    products_counted_recently: number;
    count_suggested: string[];
    by_status: Partial<Record<InventoryStatus, number>>;
    basis: "known" | "estimated";
  };
  products: InventoryProduct[];
};

export type StockCountResult = {
  id: string;
  product_id: string;
  product_name: string | null;
  unit: string | null;
  counted_on: string;
  counted_qty: string;
  expected_qty: string | null;
  variance_qty: string | null;
};

export type CreatePurchaseInput = {
  occurred_on: string;
  amount: string;
  quantity: string;
  unit?: string;
  product_name: string;
  supplier_name?: string;
  settlement?: "paid" | "credit";
};

async function businessPath(suffix: string): Promise<string> {
  const id = await resolveBusinessId();
  if (!id) throw new Error("No business selected. Finish onboarding first.");
  return `/v1/businesses/${id}${suffix}`;
}

export async function fetchInventory(): Promise<InventoryView> {
  const path = await businessPath("/analytics/inventory");
  return apiRequest<InventoryView>(path, { auth: true });
}

export async function listPurchases(limit = 20): Promise<TransactionPage> {
  const path = await businessPath("/transactions");
  const params = new URLSearchParams({ kind: "purchase", limit: String(limit) });
  return apiRequest<TransactionPage>(`${path}?${params}`, { auth: true });
}

export async function createPurchase(input: CreatePurchaseInput): Promise<Transaction> {
  const path = await businessPath("/transactions");
  return apiRequest<Transaction>(path, {
    method: "POST",
    auth: true,
    body: {
      kind: "purchase",
      occurred_on: input.occurred_on,
      amount: input.amount,
      quantity: input.quantity,
      unit: input.unit || undefined,
      product_name: input.product_name,
      product_is_new: false,
      counterparty_name: input.supplier_name || undefined,
      settlement: input.settlement ?? "paid",
    },
  });
}

export async function recordStockCount(input: {
  counted_on: string;
  product_id: string;
  counted_qty: string;
}): Promise<StockCountResult[]> {
  const path = await businessPath("/stock-counts");
  return apiRequest<StockCountResult[]>(path, {
    method: "POST",
    auth: true,
    body: {
      counted_on: input.counted_on,
      items: [{ product_id: input.product_id, counted_qty: input.counted_qty }],
    },
  });
}
