import type { RevenuePoint } from "./revenueProfit.types";

/** Monthly revenue and net profit in naira (₦), shaped like the design. */
export const revenueProfitByYear: Record<number, RevenuePoint[]> = {
  2024: [
    { month: "Jan", revenue: 1_900_000, profit: 2_400_000 },
    { month: "Feb", revenue: 2_100_000, profit: 1_500_000 },
    { month: "Mar", revenue: 2_200_000, profit: 1_600_000 },
    { month: "Apr", revenue: 1_800_000, profit: 1_400_000 },
    { month: "May", revenue: 2_500_000, profit: 1_700_000 },
    { month: "Jun", revenue: 2_300_000, profit: 1_700_000 },
    { month: "Jul", revenue: 2_000_000, profit: 2_800_000 },
    { month: "Aug", revenue: 2_800_000, profit: 2_500_000 },
    { month: "Sep", revenue: 3_400_000, profit: 2_900_000 },
    { month: "Oct", revenue: 4_400_000, profit: 3_100_000 },
    { month: "Nov", revenue: 3_900_000, profit: 2_900_000 },
    { month: "Dec", revenue: 3_300_000, profit: 2_500_000 },
  ],
  2023: [
    { month: "Jan", revenue: 1_500_000, profit: 1_200_000 },
    { month: "Feb", revenue: 1_700_000, profit: 1_100_000 },
    { month: "Mar", revenue: 1_900_000, profit: 1_300_000 },
    { month: "Apr", revenue: 1_600_000, profit: 1_000_000 },
    { month: "May", revenue: 2_000_000, profit: 1_400_000 },
    { month: "Jun", revenue: 2_200_000, profit: 1_500_000 },
    { month: "Jul", revenue: 1_800_000, profit: 1_300_000 },
    { month: "Aug", revenue: 2_300_000, profit: 1_700_000 },
    { month: "Sep", revenue: 2_700_000, profit: 2_000_000 },
    { month: "Oct", revenue: 3_300_000, profit: 2_300_000 },
    { month: "Nov", revenue: 3_000_000, profit: 2_100_000 },
    { month: "Dec", revenue: 2_600_000, profit: 1_900_000 },
  ],
};

export const availableYears = Object.keys(revenueProfitByYear)
  .map(Number)
  .sort((a, b) => b - a);

/** Years that can be selected without allowing a future period. */
export const getSelectableYears = (currentYear: number) =>
  availableYears.filter((year) => year <= currentYear);

export const insightByYear: Record<number, string> = {
  2024: "Profit fell mainly because rice cost 21% more from wholesale mills.",
  2023: "Profit held steady as wholesale prices stayed flat through the dry season.",
};