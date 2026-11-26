import type { DataTableColumn } from "@/app/components/ui/DataTable";
import StockStatusBadge, { type StockStatus } from "./StockStatusBadge";

export interface StockItem {
  id: string;
  product: string;
  lastRestocked: string;
  onHand: string;
  dailySales: string;
  daysLeft: string;
  stockValue: number;
  unitPrice: string;
  status: StockStatus;
}

export const formatNaira = (amount: number) =>
  `₦${amount.toLocaleString("en-NG")}`;

export const stockItems: StockItem[] = [
  {
    id: "rice",
    product: "Royal Stallion Rice (50kg)",
    lastRestocked: "3 Oct",
    onHand: "58 bags",
    dailySales: "0.8 / day",
    daysLeft: "~72 days",
    stockValue: 4_553_000,
    unitPrice: "₦78,500 per bag",
    status: "slow-moving",
  },
  {
    id: "beans",
    product: "Beans (25kg)",
    lastRestocked: "12 Sep",
    onHand: "24 bags",
    dailySales: "0.3 / day",
    daysLeft: "~80 days",
    stockValue: 1_488_000,
    unitPrice: "₦62,000 per bag",
    status: "slow-moving",
  },
  {
    id: "veg-oil",
    product: "Golden Terra Veg Oil (25L)",
    lastRestocked: "28 Sep",
    onHand: "21 kegs",
    dailySales: "0.2 / day",
    daysLeft: "~105 days",
    stockValue: 882_000,
    unitPrice: "₦42,000 per keg",
    status: "slow-moving",
  },
  {
    id: "unnamed",
    product: "Unnamed product",
    lastRestocked: "5 Oct",
    onHand: "34 bags",
    dailySales: "0.5 / day",
    daysLeft: "~68 days",
    stockValue: 1_292_000,
    unitPrice: "₦38,000 per bag, up 17%",
    status: "slow-moving",
  },
  {
    id: "tomato-paste",
    product: "Tomato paste (carton)",
    lastRestocked: "14 Aug",
    onHand: "18 cartons",
    dailySales: "0.12 / day",
    daysLeft: "~150 days",
    stockValue: 504_000,
    unitPrice: "₦28,000 per carton",
    status: "overstocked",
  },
  {
    id: "sugar",
    product: "Dangote Sugar (50kg)",
    lastRestocked: "8 Oct",
    onHand: "18 bags",
    dailySales: "0.4 / day",
    daysLeft: "~45 days",
    stockValue: 828_000,
    unitPrice: "₦46,000 per bag",
    status: "healthy",
  },
];

export const stockColumns: DataTableColumn<StockItem>[] = [
  {
    key: "product",
    header: "PRODUCT",
    width: "minmax(300px, 1.9fr)",
    render: (row) => (
      <div className="flex flex-col gap-px">
        <span className="body-xsmall-medium text-black">{row.product}</span>
        <span className="body-xsmall-regular text-grey-300">
          Last restocked {row.lastRestocked}
        </span>
      </div>
    ),
  },
  { key: "onHand", header: "ON HAND", width: "minmax(150px, 0.95fr)" },
  {
    key: "dailySales",
    header: "DAILY SALES",
    width: "minmax(150px, 0.95fr)",
    cellClassName: "text-black",
  },
  {
    key: "daysLeft",
    header: "DAYS LEFT (EST.)",
    width: "minmax(150px, 0.95fr)",
  },
  {
    key: "stockValue",
    header: "STOCK VALUE",
    width: "minmax(170px, 1.05fr)",
    align: "right",
    render: (row) => (
      <div className="flex flex-col items-end gap-px">
        <span className="body-small-medium text-black">
          {formatNaira(row.stockValue)}
        </span>
        <span className="body-xxsmall-regular text-grey-300">
          {row.unitPrice}
        </span>
      </div>
    ),
  },
  {
    key: "status",
    header: "STATUS",
    width: "minmax(159px, 1fr)",
    align: "center",
    render: (row) => <StockStatusBadge status={row.status} />,
  },
];
