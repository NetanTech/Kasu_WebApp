"use client";

import { useState } from "react";
import { ArrowRight } from "@/app/components/svgs/svg";
import TableHeader from "./TableHeader";
import TableRow from "./TableRow";
import {
  expenseFilters,
  filterExpenses,
  recentOutflows,
  type ExpenseFilter,
} from "./recentOutflow.data";

const RecentSalesTable = () => {
  const [activeFilter, setActiveFilter] = useState<ExpenseFilter>("All");
  const expenses = filterExpenses(recentOutflows, activeFilter);

  return (
    <section
      aria-labelledby="recent-outflow-heading"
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
        <div role="table" aria-label="Recent outflow ledger" className="min-w-[591px]">
          <div role="rowgroup">
            <TableHeader />
          </div>
          <div role="rowgroup" className="flex flex-col gap-4 pt-3">
            {expenses.length > 0 ? (
              expenses.map((expense) => (
                <TableRow key={expense.id} expense={expense} />
              ))
            ) : (
              <div role="row">
                <div role="cell" className="body-xsmall-regular py-4 text-center text-grey-300">
                  No expenses found for this filter.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecentSalesTable;
