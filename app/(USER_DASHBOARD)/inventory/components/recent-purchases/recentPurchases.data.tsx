import type { DataTableColumn } from "@/app/components/ui/DataTable";

export interface Purchase {
  id: string;
  date: string;
  product: string;
  supplier: string;
  quantity: number;
  unitCost: number;
}

export const formatNaira = (amount: number) =>
  `₦${amount.toLocaleString("en-NG")}`;

export const purchases: Purchase[] = [
  {
    id: "purchase-1",
    date: "2026-11-04",
    product: "Tomato paste",
    supplier: "Ikeja Depot",
    quantity: 33,
    unitCost: 21_000,
  },
  {
    id: "purchase-2",
    date: "2026-11-03",
    product: "Rice",
    supplier: "Ikeja Depot",
    quantity: 33,
    unitCost: 21_000,
  },
  {
    id: "purchase-3",
    date: "2026-11-02",
    product: "Beans",
    supplier: "Oshodi Depot",
    quantity: 24,
    unitCost: 62_000,
  },
  {
    id: "purchase-4",
    date: "2026-11-01",
    product: "Vegetable oil",
    supplier: "Ikeja Depot",
    quantity: 21,
    unitCost: 42_000,
  },
  {
    id: "purchase-5",
    date: "2026-10-28",
    product: "Dangote Sugar",
    supplier: "Alaba Depot",
    quantity: 18,
    unitCost: 46_000,
  },
];

// No `width` values: DataTable defaults every track to minmax(0, 1fr).
export const purchaseColumns: DataTableColumn<Purchase>[] = [
  {
    key: "date",
    header: "Date",
    render: (row) => (
      <span className="body-xsmall-regular text-grey-300">{row.date}</span>
    ),
  },
  { key: "product", header: "Product" },
  { key: "supplier", header: "Supplier" },
  {
    key: "quantity",
    header: "Qty",
    align: "right",
    render: (row) => (
      <span className="body-small-medium text-grey-300">{row.quantity}</span>
    ),
  },
  {
    key: "unitCost",
    header: "Unit cost",
    align: "right",
    render: (row) => (
      <span className="body-small-medium text-black">
        {formatNaira(row.unitCost)}
      </span>
    ),
  },
];
