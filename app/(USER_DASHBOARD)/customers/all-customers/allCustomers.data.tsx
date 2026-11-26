import type { DataTableColumn } from "@/app/components/ui/DataTable";
import CustomerStatusBadge, { type CustomerStatus } from "./CustomerStatusBadge";

export interface Customer {
  id: string;
  customer: string;
  orders: number;
  spend: number;
  averageOrder: number;
  lastOrder: string;
  owes: number;
  status: CustomerStatus;
}

export const formatNaira = (amount: number) =>
  `₦${amount.toLocaleString("en-NG")}`;

export const customers: Customer[] = [
  {
    id: "bola-foods",
    customer: "Bola Foods",
    orders: 35,
    spend: 1_015_320,
    averageOrder: 67_320,
    lastOrder: "2026-11-04",
    owes: 178_565,
    status: "top-customer",
  },
  {
    id: "sunrise-hotel",
    customer: "Sunrise Hotel",
    orders: 47,
    spend: 965_320,
    averageOrder: 51_320,
    lastOrder: "2026-11-04",
    owes: 328_565,
    status: "top-customer",
  },
  {
    id: "grace-mart",
    customer: "Grace Mart",
    orders: 28,
    spend: 742_100,
    averageOrder: 26_500,
    lastOrder: "2026-11-03",
    owes: 235_109,
    status: "active",
  },
  {
    id: "eko-canteen",
    customer: "Eko Canteen",
    orders: 19,
    spend: 418_900,
    averageOrder: 22_047,
    lastOrder: "2026-11-02",
    owes: 0,
    status: "active",
  },
  {
    id: "ade-kitchen",
    customer: "Ade Kitchen",
    orders: 22,
    spend: 356_700,
    averageOrder: 16_214,
    lastOrder: "2026-11-01",
    owes: 200_958,
    status: "active",
  },
];

export const customerColumns: DataTableColumn<Customer>[] = [
  { key: "customer", header: "Customer", width: "minmax(180px, 1.2fr)" },
  { key: "orders", header: "Order", width: "88px", align: "right" },
  {
    key: "spend",
    header: "Spend (period)",
    width: "minmax(140px, 1fr)",
    align: "right",
    render: (row) => formatNaira(row.spend),
  },
  {
    key: "averageOrder",
    header: "Avg order",
    width: "120px",
    align: "right",
    render: (row) => formatNaira(row.averageOrder),
  },
  { key: "lastOrder", header: "Last order", width: "130px", align: "right" },
  {
    key: "owes",
    header: "Owes",
    width: "120px",
    align: "right",
    render: (row) =>
      row.owes > 0 ? (
        <span className="text-error-500">{formatNaira(row.owes)}</span>
      ) : (
        <span className="text-grey-300">—</span>
      ),
  },
  {
    key: "status",
    header: "Status",
    width: "minmax(120px, 0.8fr)",
    align: "right",
    render: (row) => <CustomerStatusBadge status={row.status} />,
  },
];
