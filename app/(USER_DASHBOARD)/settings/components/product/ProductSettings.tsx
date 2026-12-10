"use client";

import { useState } from "react";

import Button from "@/app/components/ui/Button";
import DataTable, { type DataTableColumn } from "@/app/components/ui/DataTable";
import AddProductModal from "./AddProductModal";

interface ProductPrice {
  id: string;
  product: string;
  sellingPrice: string;
  costPrice: string;
  margin: string;
  onHand: string;
}

const products: ProductPrice[] = [
  {
    id: "rice",
    product: "Rice",
    sellingPrice: "₦89,462",
    costPrice: "₦85,470",
    margin: "4%",
    onHand: "60",
  },
  {
    id: "beans",
    product: "Beans",
    sellingPrice: "₦65,460",
    costPrice: "₦62,271",
    margin: "5%",
    onHand: "40",
  },
  {
    id: "palm-oil",
    product: "Palm oil",
    sellingPrice: "₦65,460",
    costPrice: "₦62,271",
    margin: "5%",
    onHand: "40",
  },
  {
    id: "flour",
    product: "Flour",
    sellingPrice: "₦65,460",
    costPrice: "₦62,271",
    margin: "5%",
    onHand: "40",
  },
  {
    id: "sugar",
    product: "Sugar",
    sellingPrice: "₦65,460",
    costPrice: "₦62,271",
    margin: "5%",
    onHand: "40",
  },
];

const columns: DataTableColumn<ProductPrice>[] = [
  { key: "product", header: "Product", width: "minmax(200px, 1.6fr)" },
  {
    key: "sellingPrice",
    header: "Selling price",
    width: "minmax(150px, 1fr)",
  },
  { key: "costPrice", header: "Cost price", width: "minmax(140px, 1fr)" },
  {
    key: "margin",
    header: "Margin",
    width: "minmax(100px, 0.7fr)",
    render: (row) => (
      <span className="body-small-medium text-grey-300">{row.margin}</span>
    ),
  },
  {
    key: "onHand",
    header: "On hand",
    width: "minmax(100px, 0.7fr)",
    render: (row) => (
      <span className="body-small-medium text-black">{row.onHand}</span>
    ),
  },
  {
    key: "actions",
    header: "",
    width: "92px",
    align: "right",
    render: () => (
      <Button size="sm" variant="secondary" className="border-blue-50 text-grey-300">
        Edit
      </Button>
    ),
  },
];

function PlusIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M10 3V17M3 10H17"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

const ProductSettings = () => {
  const [addProductOpen, setAddProductOpen] = useState(false);

  return (
    <>
      <section
        aria-labelledby="products-and-prices-heading"
        className="flex w-full flex-col gap-4 rounded-xl border border-[#E7E7E7] bg-white p-4 sm:p-6"
      >
        <div className="flex w-full flex-wrap items-center justify-between gap-4">
          <h2 id="products-and-prices-heading" className="heading-6 text-black">
            Products and prices
          </h2>

          <Button
            size="sm"
            variant="primary"
            leadingIcon={<PlusIcon />}
            onClick={() => setAddProductOpen(true)}
          >
            Add Product
          </Button>
        </div>

        <DataTable
          ariaLabel="Products and prices"
          columns={columns}
          rows={products}
          getRowKey={(row) => row.id}
          minWidth={1040}
          rowGap="gap-3"
          headerClassName="bg-blue-50"
          footer={
            <p className="body-xxsmall-regular text-grey-400">
              Price changes apply to new sales. Past sales keep the price they
              were recorded at.
            </p>
          }
        />
      </section>

      <AddProductModal
        open={addProductOpen}
        onOpenChange={setAddProductOpen}
      />
    </>
  );
};

export default ProductSettings;
