export interface SalesTrendPoint {
  month: string;
  sales: number;
}

export const salesTrendData: SalesTrendPoint[] = [
  { month: "Jan", sales: 1_900_000 },
  { month: "Feb", sales: 2_100_000 },
  { month: "Mar", sales: 2_200_000 },
  { month: "Apr", sales: 1_800_000 },
  { month: "May", sales: 2_500_000 },
  { month: "Jun", sales: 2_300_000 },
  { month: "Jul", sales: 2_000_000 },
  { month: "Aug", sales: 2_800_000 },
  { month: "Sep", sales: 3_400_000 },
  { month: "Oct", sales: 4_400_000 },
  { month: "Nov", sales: 3_900_000 },
  { month: "Dec", sales: 3_300_000 },
];
