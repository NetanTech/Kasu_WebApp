"use client";

import { useState } from "react";
import { ReceiptText } from "lucide-react";
import { ArrowRight } from "@/app/components/svgs/svg";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import type { DataState } from "@/app/components/ui/states";
import { Skeleton } from "@/components/ui/skeleton";
import TableHeader from "./TableHeader";
import TableRow, { EXPENSE_GRID } from "./TableRow";
import {
  expenseFilters,
  filterExpenses,
  recentOutflows,
  type ExpenseEntry,
  type ExpenseFilter,
} from "./recentOutflow.data";

type RecentOutflowLedgerProps = {
  state?: DataState;
  /** Live rows from the API. When omitted, the ledger shows the demo data. */
  items?: ExpenseEntry[];
};

const RecentOutflowLedger = ({
  state = "default",
  items,
}: RecentOutflowLedgerProps) => {
  const [activeFilter, setActiveFilter] = useState<ExpenseFilter>("All");
  const expenses = filterExpenses(items ?? recentOutflows, activeFilter);

  return (
    <section
      aria-labelledby="recent-outflow-heading"
      aria-busy={state === "loading"}
      className="flex w-full flex-col gap-4 rounded-xl border border-[#E7E7E7] bg-white p-4 sm:p-6"
    >
      <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <h2 id="recent-outflow-heading" className="heading-6 text-black">
          Recent Outflow Ledger
        </h2>
        <a
          href="#"
          className="inline-flex items-center gap-[2px] body-small-medium tracking-[-0.28px] text-blue-500 outline-none focus-visible:underline focus-visible:underline-offset-4"
        >
          View all expenses
          <span aria-hidden="true" className="inline-flex">
            <ArrowRight size={8} className="text-blue-500" />
          </span>
        </a>
      </div>

      {state === "empty" ? (
        <EmptyState
          icon={ReceiptText}
          title="No expenses recorded yet"
          description="Business, personal, and owner withdrawals will appear here once recorded."
        />
      ) : state === "error" ? (
        <ErrorState description="We couldn't load your outflow ledger." />
      ) : (
        <>
          <div
            role="group"
            aria-label="Filter expenses"
            className="flex w-full gap-1.5 overflow-x-auto pb-1"
          >
            {expenseFilters.map(({ label, value }) => {
              const isActive = value === activeFilter;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(value)}
                  className={`shrink-0 rounded-lg px-4 py-2 body-small-medium whitespace-nowrap outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 transition-colors ${
                    isActive
                      ? "bg-blue-500 text-white"
                      : "border border-[#E7E7E7] bg-white text-grey-400 hover:bg-grey-50"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="overflow-x-auto">
            <div
              role="table"
              aria-label="Recent outflow ledger"
              className="min-w-[591px]"
            >
              <div role="rowgroup">
                <TableHeader />
              </div>
              <div role="rowgroup" className="flex flex-col gap-4 pt-3">
                {state === "loading" ? (
                  Array.from({ length: 5 }).map((_, index) => (
                    <div
                      role="row"
                      key={`expense-skeleton-${index}`}
                      aria-hidden
                      className={EXPENSE_GRID}
                    >
                      {Array.from({ length: 4 }).map((__, cellIndex) => (
                        <div role="cell" key={cellIndex} className="min-w-0">
                          <Skeleton className="h-4 w-full max-w-28 bg-grey-50" />
                        </div>
                      ))}
                    </div>
                  ))
                ) : expenses.length > 0 ? (
                  expenses.map((expense) => (
                    <TableRow key={expense.id} expense={expense} />
                  ))
                ) : (
                  <div role="row">
                    <div
                      role="cell"
                      className="body-xsmall-regular py-4 text-center text-grey-300"
                    >
                      No expenses found for this filter.
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default RecentOutflowLedger;
