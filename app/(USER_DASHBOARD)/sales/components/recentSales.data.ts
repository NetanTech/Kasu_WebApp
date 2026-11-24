export type PaymentStatus = "paid" | "credit";

export type BuyerStyle = "default" | "footnote";

export interface RecentSale {
  id: string;
  day: string;
  time: string;
  product: string;
  quantity: string;
  buyer: string;
  amount: number;
  status: PaymentStatus;
  buyerStyle?: BuyerStyle;
}

export const recentSalesColumns = [
  "Time",
  "Product",
  "Buyer",
  "Amount",
  "Status",
] as const;

export const recentSales: RecentSale[] = [
  {
    id: "sale-1",
    day: "Today",
    time: "2:15 PM",
    product: "50kg Royal\nStallion Rice",
    quantity: "2 bags",
    buyer: "Madam\nEsther",
    amount: 172_000,
    status: "paid",
  },
  {
    id: "sale-2",
    day: "Today",
    time: "11:30 AM",
    product: "Golden\nTerra Veg Oil",
    quantity: "1 keg (25L)",
    buyer: "Walk-in\nbuyer",
    amount: 46_500,
    status: "paid",
    buyerStyle: "footnote",
  },
  {
    id: "sale-3",
    day: "Yesterday",
    time: "5:40 PM",
    product: "Dangote\nSugar\n(50kg)",
    quantity: "1 bag",
    buyer: "Alh.\nDanladi",
    amount: 48_000,
    status: "paid",
  },
  {
    id: "sale-4",
    day: "Yesterday",
    time: "3:10 PM",
    product: "50kg Royal\nStallion Rice",
    quantity: "1 bag",
    buyer: "Mama\nChuka",
    amount: 86_000,
    status: "credit",
  },
  {
    id: "sale-5",
    day: "24 Oct",
    time: "1:05 PM",
    product: "Spaghetti &\nPeak\nCartons",
    quantity: "Bulk bundle",
    buyer: "Aunty\nBukola",
    amount: 62_500,
    status: "paid",
  },
];

export const formatNaira = (amount: number) =>
  `₦${amount.toLocaleString("en-NG")}`;
