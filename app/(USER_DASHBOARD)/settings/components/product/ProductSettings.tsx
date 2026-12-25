"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Package } from "lucide-react";

import Button from "@/app/components/ui/Button";
import DataTable, { type DataTableColumn } from "@/app/components/ui/DataTable";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import type { DataState } from "@/app/components/ui/states";
import { usePreviewMode, usePreviewState } from "@/app/components/ui/usePreviewState";
import { resolveBusinessId } from "@/app/lib/api/businesses";
import { authEnabled } from "@/app/lib/api/config";
import { fetchInventory, type InventoryProduct } from "@/app/lib/api/inventory";
import { listProducts, type Product } from "@/app/lib/api/products";
import {
  fetchProductPerformance,
  type ProductPerformance,
} from "@/app/lib/api/transactions";
import AddProductModal from "./AddProductModal";
import EditProductModal from "./EditProductModal";
import { products, type ProductPrice } from "./products.data";

const missing = "Not recorded";

function localDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function yearAgoRange(): { start: string; end: string } {
  const end = new Date();
  const start = new Date(end);
  start.setDate(start.getDate() - 364);
  return { start: localDate(start), end: localDate(end) };
}

function formatNaira(value: number): string {
  return `₦${value.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
}

function formatQty(value: string, unit: string | null): string {
  const amount = Number(value);
  const qty = Number.isFinite(amount)
    ? amount.toLocaleString("en-US", { maximumFractionDigits: 2 })
    : value;
  return unit ? `${qty} ${unit}` : qty;
}

function toRow(
  product: Product,
  stock: InventoryProduct | undefined,
  sales: ProductPerformance["products"][number] | undefined,
): ProductPrice {
  const quantity = sales?.quantity_sold ? Number(sales.quantity_sold) : 0;
  const revenue = sales ? Number(sales.revenue) : 0;
  const selling = quantity > 0 && Number.isFinite(revenue) ? revenue / quantity : null;
  const costSource = stock?.average_cost ?? stock?.last_purchase_unit_cost;
  const cost = costSource != null && costSource !== "" ? Number(costSource) : null;
  const margin =
    selling != null && cost != null && selling > 0
      ? `${Math.round(((selling - cost) / selling) * 100)}%`
      : missing;

  return {
    id: product.id,
    product: product.name,
    sellingPrice: selling != null && Number.isFinite(selling) ? formatNaira(selling) : missing,
    costPrice: cost != null && Number.isFinite(cost) ? formatNaira(cost) : missing,
    margin,
    onHand:
      stock && stock.status !== "unknown"
        ? formatQty(stock.estimated_on_hand, stock.unit ?? product.unit)
        : "Unknown",
  };
}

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
  const preview = usePreviewState();
  const previewMode = usePreviewMode();
  const router = useRouter();
  const [addProductOpen, setAddProductOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [catalogue, setCatalogue] = useState<Product[]>([]);
  const [rows, setRows] = useState<ProductPrice[]>([]);
  const [liveState, setLiveState] = useState<DataState>(
    authEnabled() ? "loading" : "empty",
  );
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const refresh = useCallback(() => setReloadKey((n) => n + 1), []);

  useEffect(() => {
    if (previewMode || !authEnabled()) return;
    let cancelled = false;

    (async () => {
      setLiveState("loading");
      setError(null);
      try {
        const businessId = await resolveBusinessId();
        if (!businessId) {
          router.replace("/onboarding");
          return;
        }
        const [listed, inventory, performance] = await Promise.all([
          listProducts(),
          fetchInventory(),
          fetchProductPerformance(yearAgoRange()),
        ]);
        if (cancelled) return;
        const stockById = new Map(
          inventory.products.map((product) => [product.product_id, product]),
        );
        const salesById = new Map(
          performance.products
            .filter((product) => product.product_id)
            .map((product) => [product.product_id as string, product]),
        );
        setCatalogue(listed);
        setRows(
          listed.map((product) =>
            toRow(product, stockById.get(product.id), salesById.get(product.id)),
          ),
        );
        setLiveState(listed.length > 0 ? "default" : "empty");
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Could not load products");
        setLiveState("error");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [previewMode, reloadKey, router]);

  const state = previewMode ? preview : liveState;
  const tableRows = previewMode ? products : rows;

  const columns = useMemo<DataTableColumn<ProductPrice>[]>(
    () => [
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
        render: (row) => (
          <Button
            size="sm"
            variant="secondary"
            className="border-blue-50 text-grey-300"
            onClick={() => {
              if (previewMode) return;
              const product = catalogue.find((item) => item.id === row.id);
              if (product) setEditing(product);
            }}
          >
            Edit
          </Button>
        ),
      },
    ],
    [catalogue, previewMode],
  );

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
          rows={tableRows}
          getRowKey={(row) => row.id}
          minWidth={1040}
          rowGap="gap-3"
          headerClassName="bg-blue-50"
          state={state}
          loadingRowCount={5}
          emptyState={
            <EmptyState
              icon={Package}
              title="No products yet"
              description="Add a product, or record a sale or purchase that names one."
            />
          }
          errorState={
            <ErrorState
              description={error ?? "We couldn't load your products."}
            />
          }
          footer={
            <p className="body-xxsmall-regular text-grey-400">
              {previewMode
                ? "Price changes apply to new sales. Past sales keep the price they were recorded at."
                : "Selling price is the average from recorded sales. Cost price comes from purchases. On hand comes from stock."}
            </p>
          }
        />
      </section>

      <AddProductModal
        open={addProductOpen}
        onOpenChange={setAddProductOpen}
        persist={!previewMode && authEnabled()}
        onSaved={refresh}
      />
      <EditProductModal
        product={editing}
        onOpenChange={(open) => {
          if (!open) setEditing(null);
        }}
        onSaved={refresh}
      />
    </>
  );
};

export default ProductSettings;
