import { apiRequest } from "./client";
import type { CashBridge, MoneyMetric } from "./dashboard";
import { resolveBusinessId } from "./businesses";

export type OverviewPayload = {
  currency: string;
  period: { start: string; end: string };
  revenue: MoneyMetric;
  net_profit: MoneyMetric;
  cash_in: MoneyMetric;
  cash_out: MoneyMetric;
  net_cash_flow: MoneyMetric;
  cash_balance: MoneyMetric;
  opening_cash: MoneyMetric & { as_of?: string | null };
  cash_bridge: CashBridge;
  receivables: MoneyMetric;
  payables: MoneyMetric;
  personal_expenses: MoneyMetric;
  owner_withdrawals: MoneyMetric;
  owner_contributions: MoneyMetric;
  change_vs_previous_pct: {
    revenue: string | null;
    operating_expenses: string | null;
    net_profit: string | null;
    personal_and_withdrawals: string | null;
  };
  confidence: { level: string; reasons: string[] };
};

export async function fetchOverview(params?: {
  start?: string;
  end?: string;
}): Promise<OverviewPayload> {
  const businessId = await resolveBusinessId();
  if (!businessId) throw new Error("No business selected");
  const qs = new URLSearchParams();
  if (params?.start) qs.set("start", params.start);
  if (params?.end) qs.set("end", params.end);
  const suffix = qs.size ? `?${qs}` : "";
  return apiRequest<OverviewPayload>(
    `/v1/businesses/${businessId}/analytics/overview${suffix}`,
    { auth: true },
  );
}
