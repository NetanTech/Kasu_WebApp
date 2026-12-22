"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { StatCardItem } from "@/app/components/ui/StatCards";
import type { DataState } from "@/app/components/ui/states";
import { usePreviewMode, usePreviewState } from "@/app/components/ui/usePreviewState";
import { authEnabled } from "@/app/lib/api/config";
import {
  fetchExpenseBreakdown,
  fetchExpenseSummary,
  fetchExpenseTrend,
  listExpenses,
  type ExpenseBreakdownView,
  type ExpenseSummaryLine,
  type ExpenseSummaryView,
  type ExpenseTrendView,
} from "@/app/lib/api/expenses";
import { resolveBusinessId } from "@/app/lib/api/businesses";
import { transactionAmountNaira, type Transaction } from "@/app/lib/api/transactions";
import { formatPercent } from "@/lib/formatters";
import AddExpenseModal from "./components/expenses-header/AddExpenseModal";
import ExpensesHeader from "./components/expenses-header/ExpensesHeader";
import ExpensesSummary from "./components/expenses-summary/ExpensesSummary";
import ExpenseTrend, {
  type ExpenseTrendFilter,
  type ExpenseTrendItem,
} from "./components/expense-trend/ExpenseTrend";
import RecentOutflowLedger from "./components/recent-outflow/RecentOutflowLedger";
import type { ExpenseEntry } from "./components/recent-outflow/recentOutflow.data";
import TopExpenseCategories, {
  type ExpenseCategoryItem,
} from "./components/top-categories/TopExpenseCategories";

type ExpensesContentProps = {
  previewStates?: boolean;
};

// The API stores categories in lowercase; the ledger shows them capitalised.
const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

function toExpenseEntry(txn: Transaction): ExpenseEntry {
  const date = new Date(`${txn.occurred_on}T00:00:00`);
  return {
    id: txn.id,
    date: date.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }),
    description: txn.description || txn.counterparty_name || txn.category || "Expense",
    category: txn.category ? capitalise(txn.category) : "Uncategorised",
    type:
      txn.kind === "personal_expense"
        ? "Personal"
        : txn.kind === "owner_withdrawal"
          ? "Owner withdrawal"
          : "Business",
    amount: transactionAmountNaira(txn),
  };
}

/** Spending going up is shown in red, going down in green. */
function changePill(line: ExpenseSummaryLine) {
  if (line.change_pct == null) {
    return (
      <p className="body-xsmall-regular text-grey-300">
        {Number(line.amount) > 0 ? "No spend last period" : "Nothing spent yet"}
      </p>
    );
  }
  const change = Number(line.change_pct);
  const rising = change > 0;
  return (
    <p className={`body-xsmall-regular rounded-full ${rising ? "text-red-500" : "text-green-400"}`}>
      {rising ? "+" : ""}
      {formatPercent(change, { decimals: 1 })} vs previous period
    </p>
  );
}

function toSummaryStats(view: ExpenseSummaryView): StatCardItem[] {
  const money = (line: ExpenseSummaryLine) => ({
    value: Number(line.amount),
    valueFormat: { kind: "currency" as const, compact: true },
  });
  const { lines } = view;
  return [
    { title: "Total expenses", ...money(lines.total), bottom: changePill(lines.total) },
    { title: "Business operating", ...money(lines.business), bottom: changePill(lines.business) },
    { title: "Personal expenses", ...money(lines.personal), bottom: changePill(lines.personal) },
    { title: "Owner withdrawals", ...money(lines.withdrawals), bottom: changePill(lines.withdrawals) },
  ];
}

const toCategoryItems = (view: ExpenseBreakdownView): ExpenseCategoryItem[] =>
  view.categories.map((c) => ({
    category: capitalise(c.category),
    amount: Number(c.amount),
    sharePct: c.share_pct == null ? null : Number(c.share_pct),
  }));

function toTrendItems(view: ExpenseTrendView, filter: ExpenseTrendFilter): ExpenseTrendItem[] {
  return view.series.map((p) => {
    const date = new Date(`${p.period_start}T00:00:00`);
    return {
      label:
        filter === "week"
          ? date.toLocaleDateString("en-GB", { day: "numeric", month: "short" })
          : date.toLocaleDateString("en-GB", { month: "short" }),
      business: Number(p.operating_expenses),
      personal: Number(p.personal_and_withdrawals),
    };
  });
}

const ExpensesContent = ({ previewStates = false }: ExpensesContentProps) => {
  const preview = usePreviewState(previewStates);
  const router = useRouter();
  const previewMode = usePreviewMode(previewStates);
  const [showAddExpenses, setShowAddExpenses] = useState(false);
  const [liveState, setLiveState] = useState<DataState>(
    authEnabled() ? "loading" : "empty",
  );
  const [expenses, setExpenses] = useState<ExpenseEntry[]>([]);
  const [summary, setSummary] = useState<ExpenseSummaryView | null>(null);
  const [categories, setCategories] = useState<ExpenseCategoryItem[]>([]);
  const [reloadKey, setReloadKey] = useState(0);
  const [trendFilter, setTrendFilter] = useState<ExpenseTrendFilter>("month");
  const [trendItems, setTrendItems] = useState<ExpenseTrendItem[]>([]);
  const [trendState, setTrendState] = useState<DataState>("loading");

  const refresh = useCallback(() => setReloadKey((n) => n + 1), []);

  // Ledger, summary and categories load together.
  useEffect(() => {
    if (previewMode || !authEnabled()) return;

    let cancelled = false;

    (async () => {
      setLiveState("loading");
      try {
        const businessId = await resolveBusinessId();
        if (!businessId) {
          router.replace("/onboarding");
          return;
        }
        const [rows, summaryView, breakdown] = await Promise.all([
          listExpenses(),
          fetchExpenseSummary(),
          fetchExpenseBreakdown(),
        ]);
        if (cancelled) return;
        setExpenses(rows.map(toExpenseEntry));
        setSummary(summaryView);
        setCategories(toCategoryItems(breakdown));
        setLiveState(rows.length > 0 ? "default" : "empty");
      } catch {
        if (cancelled) return;
        setLiveState("error");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [previewMode, reloadKey, router]);

  // The trend reloads on its own when the week/month/year filter changes.
  useEffect(() => {
    if (previewMode || !authEnabled()) return;

    let cancelled = false;

    (async () => {
      setTrendState("loading");
      try {
        const view = await fetchExpenseTrend(trendFilter);
        if (cancelled) return;
        const items = toTrendItems(view, trendFilter);
        const hasSpend = items.some((i) => i.business + i.personal > 0);
        setTrendItems(items);
        setTrendState(hasSpend ? "default" : "empty");
      } catch {
        if (cancelled) return;
        setTrendState("error");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [previewMode, reloadKey, trendFilter]);

  const ledgerState = previewMode ? preview : liveState;
  const cardsState = previewMode ? preview : liveState;
  const live = !previewMode && summary !== null;

  return (
    <div className="flex w-full flex-col gap-5.75 items-stretch">
      <ExpensesHeader onAddExpense={() => setShowAddExpenses(true)} />
      <AddExpenseModal
        open={showAddExpenses}
        onOpenChange={setShowAddExpenses}
        onCreated={refresh}
      />

      <ExpensesSummary
        state={cardsState}
        stats={live ? toSummaryStats(summary) : undefined}
      />

      <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ExpenseTrend
            state={previewMode ? preview : trendState}
            items={previewMode ? undefined : trendItems}
            filter={trendFilter}
            onFilterChange={setTrendFilter}
          />
        </div>
        <div className="lg:col-span-5">
          <TopExpenseCategories
            state={cardsState}
            items={live ? categories : undefined}
          />
        </div>
      </div>

      <RecentOutflowLedger
        state={ledgerState}
        items={previewMode ? undefined : expenses}
      />
    </div>
  );
};

export default ExpensesContent;
