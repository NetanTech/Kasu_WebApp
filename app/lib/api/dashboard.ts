import { apiRequest } from "./client";

export type MoneyMetric = {
  value: string;
  basis: string;
};

export type CashBridge = {
  opening_cash: MoneyMetric;
  net_profit: MoneyMetric;
  stock_value_increase: MoneyMetric;
  customer_debt_increase: MoneyMetric;
  supplier_debt_increase: MoneyMetric;
  loan_principal_repaid: MoneyMetric;
  owner_withdrawals: MoneyMetric;
  owner_capital: MoneyMetric;
  equipment_purchases: MoneyMetric;
  unexplained_difference: MoneyMetric;
  closing_cash: MoneyMetric;
};

export type InputCostsInflation = {
  available: boolean;
  reason: string | null;
  basis?: string;
  input_inflation_pct?: string;
  products?: Array<{
    product_id: string;
    name: string;
    cost_change_pct: string;
  }>;
};

export type InflationBlock = {
  available: boolean;
  reason?: string | null;
  basis?: string;
  inflation_pct?: string | null;
  nominal_revenue_growth_pct?: string | null;
  real_revenue_growth_pct?: string | null;
  series_label?: string;
  input_costs?: InputCostsInflation;
};

export type DashboardPayload = {
  currency: string;
  period: { start: string; end: string };
  headline: {
    revenue: MoneyMetric;
    gross_profit: MoneyMetric;
    gross_margin_pct: string | null;
    operating_expenses: MoneyMetric;
    net_profit: MoneyMetric;
    net_cash_flow: MoneyMetric;
    cash_in: MoneyMetric;
    cash_out: MoneyMetric;
    cash_balance?: MoneyMetric;
    opening_cash?: MoneyMetric & { as_of?: string | null };
    receivables: MoneyMetric;
    payables: MoneyMetric;
  };
  cash_bridge?: CashBridge;
  change_vs_previous_pct: {
    revenue: string | null;
    gross_profit: string | null;
    operating_expenses: string | null;
    net_profit: string | null;
  };
  confidence: { level: string; reasons: string[] };
  health: {
    score: number | null;
    dimensions: Array<{
      key: string;
      label?: string;
      weight: number;
      score: number | null;
      explanation: string;
      basis: string | null;
    }>;
  };
  recommendations: Array<{
    code: string;
    title: string;
    recommendation: string;
  }>;
  business_vs_personal: {
    net_profit: MoneyMetric;
    personal_expenses: MoneyMetric;
    owner_withdrawals: MoneyMetric;
    retained_in_business: MoneyMetric;
  };
  inflation: InflationBlock;
  customers?: { summary?: { debtors?: number } };
  trend: unknown[];
};

export async function fetchDashboard(
  businessId: string,
): Promise<DashboardPayload> {
  return apiRequest<DashboardPayload>(
    `/v1/businesses/${businessId}/dashboard`,
    { auth: true },
  );
}

export function moneyNumber(metric: MoneyMetric | string | null | undefined): number {
  if (metric == null) return 0;
  const raw = typeof metric === "string" ? metric : metric.value;
  const n = Number(raw);
  return Number.isFinite(n) ? n : 0;
}

export function pctNumber(value: string | null | undefined): number | null {
  if (value == null || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}
