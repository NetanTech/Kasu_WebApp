"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { StatCardItem } from "@/app/components/ui/StatCards";
import type { DataState } from "@/app/components/ui/states";
import { usePreviewMode, usePreviewState } from "@/app/components/ui/usePreviewState";
import { resolveBusinessId } from "@/app/lib/api/businesses";
import { authEnabled } from "@/app/lib/api/config";
import {
  fetchInventory,
  listPurchases,
  type InventoryProduct,
  type InventoryView,
} from "@/app/lib/api/inventory";
import { transactionAmountNaira, type Transaction } from "@/app/lib/api/transactions";
import { formatNaira } from "@/lib/formatters";
import InventorySummary from "./components/inventory-summary/InventorySummary";
import RecentPurchasesCard from "./components/recent-purchases/RecentPurchasesCard";
import type { Purchase } from "./components/recent-purchases/recentPurchases.data";
import RestockRecommendations from "./components/restock-recommendations/RestockRecommendations";
import StockLevelCard from "./components/stock-level/StockLevelCard";
import type { StockItem } from "./components/stock-level/stockLevels.data";
import InventoryHeader, {
  type CountProduct,
} from "./components/inventory-header/InventoryHeader";

type InventoryContentProps = {
  previewStates?: boolean;
};

function formatQty(value: string | null): string {
  if (value == null || value === "") return "0";
  const n = Number(value);
  return Number.isFinite(n)
    ? n.toLocaleString("en-NG", { maximumFractionDigits: 2 })
    : value;
}

function formatDay(iso: string | null): string {
  if (!iso) return "not recorded";
  const dt = new Date(`${iso}T00:00:00`);
  return dt.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

function toStockItem(product: InventoryProduct): StockItem {
  const unit = product.unit ? ` ${product.unit}` : "";
  const unitCost = product.last_purchase_unit_cost ?? product.average_cost;
  return {
    id: product.product_id,
    product: product.name,
    lastRestocked: formatDay(product.last_purchase),
    onHand:
      product.status === "unknown"
        ? "Unknown"
        : `${formatQty(product.estimated_on_hand)}${unit}`,
    dailySales: `${formatQty(product.daily_sales_rate)} / day`,
    daysLeft:
      product.estimated_days_left == null
        ? "Unknown"
        : `~${formatQty(product.estimated_days_left)} days`,
    stockValue: Number(product.estimated_value) || 0,
    unitPrice: unitCost
      ? `${formatNaira(Number(unitCost))}${product.unit ? ` per ${product.unit}` : ""}`
      : "Cost unknown",
    status: product.status,
  };
}

function toPurchase(txn: Transaction): Purchase {
  const qty = txn.quantity == null ? null : Number(txn.quantity);
  const amount = transactionAmountNaira(txn);
  return {
    id: txn.id,
    date: txn.occurred_on,
    product: txn.product_name ?? txn.description ?? "Purchase",
    supplier: txn.counterparty_name ?? "Supplier not named",
    quantity: qty == null || !Number.isFinite(qty) ? "—" : formatQty(String(qty)),
    unitCost: qty && qty > 0 ? amount / qty : amount,
  };
}

function toSummary(view: InventoryView): StatCardItem[] {
  const reorderCount =
    (view.summary.by_status.low ?? 0) + (view.summary.by_status.out_of_stock ?? 0);
  const fastest = [...view.products].sort(
    (a, b) => Number(b.daily_sales_rate) - Number(a.daily_sales_rate),
  )[0];
  const cover = view.summary.days_of_inventory;
  return [
    {
      title: "Inventory value",
      value: Number(view.summary.estimated_inventory_value) || 0,
      valueFormat: { kind: "currency", compact: true },
      bottom: (
        <p className="text-grey-300 body-xsmall-regular">
          {view.summary.basis === "known" ? "From recent counts" : "Estimated from records"}
        </p>
      ),
    },
    {
      title: "Need reordering",
      value: reorderCount,
      valueFormat: { kind: "number" },
      bottom: <p className="text-grey-300 body-xsmall-regular">Under 7 days left</p>,
    },
    {
      title: "Fastest mover",
      value: fastest && Number(fastest.daily_sales_rate) > 0 ? fastest.name : "—",
      bottom: (
        <p className="text-grey-300 body-xsmall-regular">
          {fastest && Number(fastest.daily_sales_rate) > 0
            ? `${formatQty(fastest.daily_sales_rate)} units a day`
            : "No sales in this window"}
        </p>
      ),
    },
    {
      title: "Average stock cover",
      value: cover == null ? "—" : Number(cover),
      valueFormat: cover == null ? undefined : { kind: "number", suffix: " Days" },
      bottom: (
        <p className="text-grey-300 body-xsmall-regular">At current sales pace</p>
      ),
    },
  ];
}

function toRestockNotes(products: InventoryProduct[]) {
  const notes: Array<{ text: string; sub: string }> = [];
  for (const product of products) {
    if (product.reorder) {
      const cost = product.reorder.estimated_cost
        ? ` About ${formatNaira(Number(product.reorder.estimated_cost))}.`
        : "";
      notes.push({
        text: `${product.name} has about ${formatQty(product.estimated_days_left)} days of stock left.`,
        sub: `Reorder ${formatQty(product.reorder.suggested_quantity)}${product.unit ? ` ${product.unit}` : ""} to cover ${product.reorder.covers_days} days.${cost}`,
      });
    } else if (product.status === "unknown") {
      notes.push({
        text: `${product.name} has sales, but stock cannot be estimated yet.`,
        sub: "Record the purchases or count what is on the shelf.",
      });
    } else if (product.status === "slow" || product.status === "dead") {
      notes.push({
        text: `${product.name} is moving slowly${product.estimated_days_left ? ` (${formatQty(product.estimated_days_left)} days of stock)` : ""}.`,
        sub: "Hold off reordering until it clears.",
      });
    }
  }
  return notes.slice(0, 6);
}

const InventoryContent = ({ previewStates = false }: InventoryContentProps) => {
  const preview = usePreviewState(previewStates);
  const previewMode = usePreviewMode(previewStates);
  const router = useRouter();
  const [liveState, setLiveState] = useState<DataState>(
    authEnabled() ? "loading" : "empty",
  );
  const [purchaseState, setPurchaseState] = useState<DataState>(
    authEnabled() ? "loading" : "empty",
  );
  const [summary, setSummary] = useState<StatCardItem[] | undefined>(undefined);
  const [stock, setStock] = useState<StockItem[]>([]);
  const [countProducts, setCountProducts] = useState<CountProduct[]>([]);
  const [notes, setNotes] = useState<Array<{ text: string; sub: string }>>([]);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const refresh = useCallback(() => setReloadKey((n) => n + 1), []);

  useEffect(() => {
    if (previewMode || !authEnabled()) return;

    let cancelled = false;

    (async () => {
      setLiveState("loading");
      setPurchaseState("loading");
      setError(null);
      try {
        const businessId = await resolveBusinessId();
        if (!businessId) {
          router.replace("/onboarding");
          return;
        }
        const [view, page] = await Promise.all([fetchInventory(), listPurchases()]);
        if (cancelled) return;

        const rows = view.products.map(toStockItem);
        const restock = toRestockNotes(view.products);
        setSummary(toSummary(view));
        setStock(rows);
        setCountProducts(
          view.products.map((product) => ({
            id: product.product_id,
            name: product.name,
            onHand:
              product.status === "unknown"
                ? "0"
                : `${product.estimated_on_hand}${product.unit ? ` ${product.unit}` : ""}`,
          })),
        );
        setNotes(restock);
        setPurchases(page.items.map(toPurchase));
        setLiveState(rows.length > 0 ? "default" : "empty");
        setPurchaseState(page.items.length > 0 ? "default" : "empty");
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Could not load inventory");
        setLiveState("error");
        setPurchaseState("error");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [previewMode, reloadKey, router]);

  const state = previewMode ? preview : liveState;
  const purchasesView = previewMode ? preview : purchaseState;
  const restockState =
    previewMode || state !== "default" ? state : notes.length > 0 ? "default" : "empty";

  return (
    <div className="flex w-full flex-col gap-5.5 items-stretch">
      <InventoryHeader
        live={!previewMode && authEnabled()}
        products={previewMode ? undefined : countProducts}
        onChanged={refresh}
      />

      {error && state === "error" ? (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}

      <InventorySummary state={state} items={previewMode ? undefined : summary} />

      <RestockRecommendations
        state={restockState}
        items={previewMode ? undefined : notes}
      />

      <StockLevelCard state={state} items={previewMode ? undefined : stock} />

      <RecentPurchasesCard
        state={purchasesView}
        items={previewMode ? undefined : purchases}
      />
    </div>
  );
};

export default InventoryContent;
