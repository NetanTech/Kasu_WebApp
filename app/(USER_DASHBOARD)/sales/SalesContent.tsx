"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { DataState } from "@/app/components/ui/states";
import { usePreviewState } from "@/app/components/ui/usePreviewState";
import { resolveBusinessId } from "@/app/lib/api/businesses";
import { authEnabled } from "@/app/lib/api/config";
import {
  fetchProductPerformance,
  fetchSalesOverview,
  listSales,
  transactionAmountNaira,
  type Transaction,
} from "@/app/lib/api/transactions";
import type { BestSellingProduct } from "./components/best-selling-products/bestSellingProducts.data";
import { BestSellingProductsCard } from "./components/best-selling-products";
import RecentSalesCard from "./components/recent-sales/RecentSalesCard";
import type { RecentSale } from "./components/recent-sales/recentSales.data";
import AddSaleModal from "./components/sales-header/AddSaleModal";
import SalesHeader from "./components/sales-header/SalesHeader";
import SalesSummary, {
  type SalesSummaryValues,
} from "./components/sales-summary/SalesSummary";
import SalesTrend from "./components/sales-trend/SalesTrend";

type SalesContentProps = {
  previewStates?: boolean;
};

function formatDayLabel(isoDate: string): string {
  const today = new Date();
  const y = today.getFullYear();
  const m = String(today.getMonth() + 1).padStart(2, "0");
  const d = String(today.getDate()).padStart(2, "0");
  const todayIso = `${y}-${m}-${d}`;

  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const y2 = yesterday.getFullYear();
  const m2 = String(yesterday.getMonth() + 1).padStart(2, "0");
  const d2 = String(yesterday.getDate()).padStart(2, "0");
  const yesterdayIso = `${y2}-${m2}-${d2}`;

  if (isoDate === todayIso) return "Today";
  if (isoDate === yesterdayIso) return "Yesterday";
  const dt = new Date(`${isoDate}T00:00:00`);
  return dt.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

function formatTimeLabel(isoTime: string | null, createdAt: string): string {
  const raw = isoTime ?? createdAt;
  const dt = isoTime
    ? new Date(`1970-01-01T${isoTime}`)
    : new Date(createdAt);
  if (Number.isNaN(dt.getTime())) return "—";
  return dt.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

function toRecentSale(txn: Transaction): RecentSale {
  const qty =
    txn.quantity != null
      ? `${txn.quantity}${txn.unit ? ` ${txn.unit}` : ""}`
      : "—";
  return {
    id: txn.id,
    day: formatDayLabel(txn.occurred_on),
    time: formatTimeLabel(txn.occurred_time, txn.created_at),
    product: txn.product_name ?? txn.description ?? "Sale",
    quantity: qty,
    buyer: txn.counterparty_name ?? "Walk-in buyer",
    amount: transactionAmountNaira(txn),
    status: txn.settlement === "credit" ? "credit" : "paid",
    buyerStyle: txn.counterparty_name ? "default" : "footnote",
  };
}

function toBestSellers(
  products: Array<{
    product_id: string | null;
    name: string;
    revenue: string;
    quantity_sold: string | null;
  }>,
): BestSellingProduct[] {
  const top = products.slice(0, 5);
  const total = top.reduce((sum, p) => sum + Number(p.revenue || 0), 0) || 1;
  return top.map((p, index) => {
    const amount = Number(p.revenue || 0);
    const share = Math.round((amount / total) * 100);
    return {
      id: p.product_id ?? `product-${index}`,
      name: p.name,
      soldLabel:
        p.quantity_sold != null ? `${p.quantity_sold} sold` : "Units not tracked",
      amount,
      shareLabel: `${share}% of total`,
      progressPercent: share,
    };
  });
}

const SalesContent = ({ previewStates = false }: SalesContentProps) => {
  const preview = usePreviewState(previewStates);
  const router = useRouter();
  const [previewMode, setPreviewMode] = useState(previewStates);
  const [showAddSales, setShowAddSales] = useState(false);
  const [liveState, setLiveState] = useState<DataState>("loading");
  const [summary, setSummary] = useState<SalesSummaryValues | null>(null);
  const [sales, setSales] = useState<RecentSale[]>([]);
  const [products, setProducts] = useState<BestSellingProduct[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (previewStates) {
      setPreviewMode(true);
      return;
    }
    setPreviewMode(new URLSearchParams(window.location.search).has("preview"));
  }, [previewStates]);

  const refresh = useCallback(() => setReloadKey((n) => n + 1), []);

  useEffect(() => {
    if (previewMode || !authEnabled()) {
      if (!authEnabled()) setLiveState("empty");
      return;
    }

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

        const [overview, page, productPerf] = await Promise.all([
          fetchSalesOverview(),
          listSales({ limit: 20 }),
          fetchProductPerformance(),
        ]);

        if (cancelled) return;

        const revenue = Number(overview.revenue?.value ?? 0);
        const change = overview.change_vs_previous_pct?.revenue;
        setSummary({
          revenue: Number.isFinite(revenue) ? revenue : 0,
          saleCount: page.total,
          revenueChangePct:
            change == null || change === "" ? null : Number(change),
        });
        setSales(page.items.map(toRecentSale));
        setProducts(toBestSellers(productPerf.products ?? []));
        setLiveState(page.total > 0 || revenue > 0 ? "default" : "empty");
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Could not load sales");
        setLiveState("error");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [previewMode, reloadKey, router]);

  const state = previewMode ? preview : liveState;

  return (
    <div className="flex w-full flex-col items-stretch gap-5.75">
      <SalesHeader onAddSale={() => setShowAddSales(true)} />
      <AddSaleModal
        open={showAddSales}
        onOpenChange={setShowAddSales}
        onCreated={refresh}
      />

      {error && state === "error" ? (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}

      <SalesSummary state={state} values={summary} />

      <SalesTrend state={state} />

      <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <BestSellingProductsCard state={state} products={products} />
        </div>
        <div className="lg:col-span-7">
          <RecentSalesCard state={state} sales={sales} />
        </div>
      </div>
    </div>
  );
};

export default SalesContent;
