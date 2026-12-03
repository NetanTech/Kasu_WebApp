export type RevenueProfitState = "default" | "empty" | "error" | "loading";

export interface RevenuePoint {
  month: string;
  revenue: number;
  profit: number;
}
