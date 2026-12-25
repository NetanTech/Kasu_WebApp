"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { DataState } from "@/app/components/ui/states";
import { usePreviewMode, usePreviewState } from "@/app/components/ui/usePreviewState";
import { fetchTrendSeries, type TrendRange } from "@/app/lib/api/trends";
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
import SalesHeader, {
  type SalesPeriod,
} from "./components/sales-header/SalesHeader";
import SalesSummary, {
  type SalesSummaryValues,
} from "./components/sales-summary/SalesSummary";
import SalesTrend from "./components/sales-trend/SalesTrend";
import type { SalesPoint } from "./components/sales-trend/SalesTrendChart";

type SalesContentProps = {
  previewStates?: boolean;
};

const RECENT_LIMIT = 20;

function isoDay(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function periodRange(period: SalesPeriod): { start: string; end: string } {
  const today = new Date();
  const end = isoDay(today);

  if (period === "this_week") {
    const start = new Date(today);
    const weekday = start.getDay();
    const mondayOffset = weekday === 0 ? 6 : weekday - 1;
    start.setDate(start.getDate() - mondayOffset);
    return { start: isoDay(start), end };
  }

  if (period === "last_month") {
    const start = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    const last = new Date(today.getFullYear(), today.getMonth(), 0);
    return { start: isoDay(start), end: isoDay(last) };
  }

  if (period === "this_year") {
    return { start: `${today.getFullYear()}-01-01`, end };
  }

  return {
    start: `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-01`,
    end,
  };
}

function formatUpdated(at: Date | null): string {
  if (!at) return "Updated just now";
  const minutes = Math.round((Date.now() - at.getTime()) / 60000);
  if (minutes < 1) return "Updated just now";
  if (minutes < 60) return `Updated ${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `Updated ${hours}h ago`;
  return `Updated ${at.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}`;
}

function csvCell(value: string): string {
  if (/[",\n]/.test(value)) return `"${value.replace(/"/g, '""')}"`;
  return value;
}

function salesCsv(items: Transaction[]): string {
  const header = ["Date", "Time", "Product", "Quantity", "Unit", "Buyer", "Amount", "Status"];
  const rows = items.map((txn) =>
    [
      txn.occurred_on,
      txn.occurred_time ?? "",
      txn.product_name ?? txn.description ?? "Sale",
      txn.quantity ?? "",
      txn.unit ?? "",
      txn.counterparty_name ?? "Walk-in buyer",
      String(transactionAmountNaira(txn)),
      txn.settlement,
    ]
      .map((cell) => csvCell(cell))
      .join(","),
  );
  return [header.join(","), ...rows].join("\n");
}

function downloadCsv(filename: string, csv: string) {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function formatDayLabel(isoDate: string): string {
  const today = new Date();
  const todayIso = isoDay(today);

  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const yesterdayIso = isoDay(yesterday);

  if (isoDate === todayIso) return "Today";
  if (isoDate === yesterdayIso) return "Yesterday";
  const dt = new Date(`${isoDate}T00:00:00`);
  return dt.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

// The API returns quantities as decimal strings ("8.0000"); show them as plain numbers.
function formatQuantity(value: string | null): string {
  if (value == null) return "—";
  const n = Number(value);
  return Number.isFinite(n) ? n.toLocaleString("en-NG", { maximumFractionDigits: 2 }) : value;
}

// Only show a time the sale actually has. Falling back to when the record was entered would
// show the wrong time for backdated sales.
function formatTimeLabel(isoTime: string | null): string {
  if (!isoTime) return "—";
  const dt = new Date(`1970-01-01T${isoTime}`);
  if (Number.isNaN(dt.getTime())) return "—";
  return dt.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

function toRecentSale(txn: Transaction): RecentSale {
  const qty =
    txn.quantity != null
      ? `${formatQuantity(txn.quantity)}${txn.unit ? ` ${txn.unit}` : ""}`
      : "—";
  return {
    id: txn.id,
    day: formatDayLabel(txn.occurred_on),
    time: formatTimeLabel(txn.occurred_time),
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
        p.quantity_sold != null
          ? `${formatQuantity(p.quantity_sold)} sold`
          : "Units not tracked",
      amount,
      shareLabel: `${share}% of total`,
      progressPercent: share,
    };
  });
}

const SalesContent = ({ previewStates = false }: SalesContentProps) => {
  const preview = usePreviewState(previewStates);
  const router = useRouter();
  const previewMode = usePreviewMode(previewStates);
  const [showAddSales, setShowAddSales] = useState(false);
  const [period, setPeriod] = useState<SalesPeriod>("this_month");
  const [showAll, setShowAll] = useState(false);
  const [trendFilter, setTrendFilter] = useState<TrendRange>("month");
  const [trendItems, setTrendItems] = useState<SalesPoint[]>([]);
  const [trendState, setTrendState] = useState<DataState>("loading");
  const [liveState, setLiveState] = useState<DataState>(
    authEnabled() ? "loading" : "empty",
  );
  const [summary, setSummary] = useState<SalesSummaryValues | null>(null);
  const [sales, setSales] = useState<RecentSale[]>([]);
  const [saleTotal, setSaleTotal] = useState<number | undefined>(undefined);
  const [products, setProducts] = useState<BestSellingProduct[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [loadedAt, setLoadedAt] = useState<Date | null>(null);
  const [exporting, setExporting] = useState(false);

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

        const range = periodRange(period);
        const [overview, page, productPerf] = await Promise.all([
          fetchSalesOverview(range),
          listSales({
            limit: showAll ? 500 : RECENT_LIMIT,
            start: range.start,
            end: range.end,
          }),
          fetchProductPerformance(range),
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
        setSaleTotal(page.total);
        setProducts(toBestSellers(productPerf.products ?? []));
        setLoadedAt(new Date());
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
  }, [previewMode, reloadKey, router, period, showAll]);

  // The trend reloads on its own when the week/month/year filter changes.
  useEffect(() => {
    if (previewMode || !authEnabled()) return;

    let cancelled = false;

    (async () => {
      setTrendState("loading");
      try {
        const view = await fetchTrendSeries(trendFilter);
        if (cancelled) return;
        const items = view.series.map((p) => {
          const date = new Date(`${p.period_start}T00:00:00`);
          return {
            month:
              trendFilter === "week"
                ? date.toLocaleDateString("en-GB", { day: "numeric", month: "short" })
                : date.toLocaleDateString("en-GB", { month: "short" }),
            sales: Number(p.revenue),
          };
        });
        const hasSales = items.some((i) => i.sales > 0);
        setTrendItems(items);
        setTrendState(hasSales ? "default" : "empty");
      } catch {
        if (cancelled) return;
        setTrendState("error");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [previewMode, reloadKey, trendFilter]);

  const exportSales = async () => {
    if (exporting) return;
    setExporting(true);
    setError(null);
    try {
      const range = periodRange(period);
      const page = await listSales({ limit: 500, start: range.start, end: range.end });
      downloadCsv(`kasu-sales-${range.start}-to-${range.end}.csv`, salesCsv(page.items));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not export sales");
    } finally {
      setExporting(false);
    }
  };

  const state = previewMode ? preview : liveState;

  return (
    <div className="flex w-full flex-col items-stretch gap-5.75">
      <SalesHeader
        onAddSale={() => setShowAddSales(true)}
        period={period}
        onPeriodChange={(next) => {
          setShowAll(false);
          setPeriod(next);
        }}
        updatedLabel={formatUpdated(loadedAt)}
      />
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

      <SalesTrend
        state={previewMode ? preview : trendState}
        items={previewMode ? undefined : trendItems}
        filter={trendFilter}
        onFilterChange={setTrendFilter}
      />

      <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <BestSellingProductsCard state={state} products={products} />
        </div>
        <div className="lg:col-span-7">
          <RecentSalesCard
            state={state}
            sales={sales}
            total={saleTotal}
            showingAll={showAll}
            onViewAll={
              previewMode
                ? undefined
                : () => setShowAll((current) => !current)
            }
            onExport={previewMode ? undefined : () => void exportSales()}
            exporting={exporting}
          />
        </div>
      </div>
    </div>
  );
};

export default SalesContent;
