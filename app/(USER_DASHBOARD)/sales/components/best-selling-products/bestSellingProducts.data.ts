export interface BestSellingProduct {
  id: string;
  name: string;
  soldLabel: string;
  amount: number;
  shareLabel: string;
  progressPercent: number;
}

export const bestSellingProducts: BestSellingProduct[] = [
  {
    id: "rice",
    name: "50kg Royal Stallion Rice",
    soldLabel: "42 bags sold",
    amount: 1_850_000,
    shareLabel: "48% of total",
    progressPercent: 75,
  },
  {
    id: "oil",
    name: "Golden Terra Veg Oil (25L)",
    soldLabel: "18 kegs sold",
    amount: 840_000,
    shareLabel: "22% of total",
    progressPercent: 45,
  },
  {
    id: "sugar",
    name: "Dangote Sugar (50kg)",
    soldLabel: "10 bags sold",
    amount: 480_000,
    shareLabel: "12% of total",
    progressPercent: 25,
  },
];

export const formatNaira = (amount: number) =>
  `₦${amount.toLocaleString("en-NG")}`;
