import { apiRequest } from "./client";
import { resolveBusinessId } from "./businesses";
import type { Transaction, TransactionPage } from "./transactions";
import { fetchTrendSeries, type TrendRange } from "./trends";

/** "expense" is a business cost; "personal_expense" is personal spending paid from business cash. */
export type ExpenseKind = "expense" | "personal_expense";

export type CreateExpenseInput = {
  kind: ExpenseKind;
  occurred_on: string;
  amount: string;
  category?: string;
  description?: string;
};

async function businessPath(suffix = ""): Promise<string> {
  const id = await resolveBusinessId();
  if (!id) throw new Error("No business selected. Finish onboarding first.");
  return `/v1/businesses/${id}${suffix}`;
}

/** Business expenses, personal spending and owner withdrawals together, newest first. The API filters one kind at a time. */
export async function listExpenses(limit = 50): Promise<Transaction[]> {
  const path = await businessPath("/transactions");
  const kinds = ["expense", "personal_expense", "owner_withdrawal"];
  const pages = await Promise.all(
    kinds.map((kind) => {
      const params = new URLSearchParams({ kind, limit: String(limit) });
      return apiRequest<TransactionPage>(`${path}?${params}`, { auth: true });
    }),
  );
  return pages
    .flatMap((page) => page.items)
    .sort(
      (a, b) =>
        b.occurred_on.localeCompare(a.occurred_on) ||
        b.created_at.localeCompare(a.created_at),
    );
}

export async function createExpense(input: CreateExpenseInput): Promise<Transaction> {
  const path = await businessPath("/transactions");
  return apiRequest<Transaction>(path, {
    method: "POST",
    auth: true,
    body: {
      kind: input.kind,
      occurred_on: input.occurred_on,
      amount: input.amount,
      category: input.category || undefined,
      description: input.description || undefined,
      settlement: "paid",
    },
  });
}

export type ExpenseSummaryLine = {
  amount: string;
  previous_amount: string;
  change_pct: string | null;
};

/** GET /analytics/expense-summary. Amounts are decimal strings in naira. */
export type ExpenseSummaryView = {
  currency: string;
  period: { start: string; end: string };
  previous_period: { start: string; end: string };
  lines: Record<"business" | "personal" | "withdrawals" | "total", ExpenseSummaryLine>;
};

export type ExpenseCategoryRow = {
  category: string;
  amount: string;
  share_pct: string | null;
  previous_amount: string;
  change_pct: string | null;
};

/** GET /analytics/expenses: business expenses by category. */
export type ExpenseBreakdownView = {
  currency: string;
  period: { start: string; end: string };
  total: string;
  previous_total: string;
  categories: ExpenseCategoryRow[];
};

export type ExpenseTrendPoint = {
  period_start: string;
  operating_expenses: string;
  personal_and_withdrawals: string;
};

export type ExpenseTrendView = {
  granularity: "day" | "week" | "month";
  series: ExpenseTrendPoint[];
};

export async function fetchExpenseSummary(): Promise<ExpenseSummaryView> {
  const path = await businessPath("/analytics/expense-summary");
  return apiRequest<ExpenseSummaryView>(path, { auth: true });
}

export async function fetchExpenseBreakdown(): Promise<ExpenseBreakdownView> {
  const path = await businessPath("/analytics/expenses");
  return apiRequest<ExpenseBreakdownView>(path, { auth: true });
}

/**
 * Spending over time. "week" shows the last 12 weeks; "month" shows the last 6 months and
 * "year" the last 12 months.
 */
export async function fetchExpenseTrend(range: TrendRange): Promise<ExpenseTrendView> {
  return fetchTrendSeries(range);
}
