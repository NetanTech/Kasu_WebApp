import { apiRequest } from "./client";
import { resolveBusinessId } from "./businesses";

/** Week shows the last 12 weeks; month the last 6 months; year the last 12 months. */
export type TrendRange = "week" | "month" | "year";

export type TrendPoint = {
  period_start: string;
  revenue: string;
  operating_expenses: string;
  personal_and_withdrawals: string;
  net_cash_flow: string;
};

export type TrendView = {
  granularity: "day" | "week" | "month";
  series: TrendPoint[];
};

const isoDay = (d: Date) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

/** GET /analytics/trends for the business, covering the window for the chosen range. */
export async function fetchTrendSeries(range: TrendRange): Promise<TrendView> {
  const id = await resolveBusinessId();
  if (!id) throw new Error("No business selected. Finish onboarding first.");

  const today = new Date();
  const start = new Date(today);
  let granularity: TrendView["granularity"] = "month";
  if (range === "week") {
    granularity = "week";
    start.setDate(start.getDate() - 7 * 12);
  } else {
    start.setMonth(start.getMonth() - (range === "year" ? 11 : 5));
    start.setDate(1);
  }
  const params = new URLSearchParams({
    start: isoDay(start),
    end: isoDay(today),
    granularity,
  });
  return apiRequest<TrendView>(`/v1/businesses/${id}/analytics/trends?${params}`, { auth: true });
}
