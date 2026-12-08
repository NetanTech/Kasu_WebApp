import type { DataState } from "@/app/components/ui/states";

export type RevenueProfitState = DataState;

export interface RevenuePoint {
  month: string;
  revenue: number;
  profit: number;
}
