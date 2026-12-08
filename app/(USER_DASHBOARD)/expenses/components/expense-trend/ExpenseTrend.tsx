"use client";

import { useState } from "react";
import { ChartNoAxesColumn } from "lucide-react";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import type { DataState } from "@/app/components/ui/states";
import { Skeleton } from "@/components/ui/skeleton";

const filters = ["week", "month", "year"];

type ExpenseTrendProps = {
  state?: DataState;
};

const ExpenseTrend = ({ state = "default" }: ExpenseTrendProps) => {
  const [filter, setFilter] = useState<"week" | "month" | "year">("month");

  return (
    <div
      aria-busy={state === "loading"}
      className="p-6 bg-white border border-grey-50 rounded-xl flex flex-col gap-5 w-full"
    >
      <div className="flex flex-col md:flex-row items-start md:items-center w-full justify-between gap-4">
        <div className="flex flex-col ">
          <p className="body-large-medium text-black">Expense trend</p>
          <p className="text-[12px] text-grey-400 leading-4">
            Revenue progression across October batches
          </p>
        </div>

        {/* Tab */}
        <div className="flex w-full items-center justify-between rounded-xl bg-[#f9f9f9] md:w-fit md:shrink-0">
          {filters.map((f) => (
            <button
              type="button"
              className={`rounded-lg w-full md:w-fit px-4 capitalize py-1.5 ${filter === f ? "text-white bg-blue-500 body-small-medium shadow-[0px_1px_2px_0px_#0000000D]" : "text-grey-400 body-xsmall-medium"}`}
              onClick={() => setFilter(f as "week" | "month" | "year")}
              key={f}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {state === "loading" ? (
        <Skeleton className="h-52 w-full rounded-xl bg-grey-50" />
      ) : state === "empty" ? (
        <EmptyState
          icon={ChartNoAxesColumn}
          title="No expense trend yet"
          description="Once expenses are recorded, your spending progression will appear here."
        />
      ) : state === "error" ? (
        <ErrorState description="We couldn't load your expense trend." />
      ) : null}
    </div>
  );
};

export default ExpenseTrend;
