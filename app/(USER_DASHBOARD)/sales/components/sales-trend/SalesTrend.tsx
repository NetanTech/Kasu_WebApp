"use client";

import { useState } from "react";
import { ChartNoAxesColumn } from "lucide-react";
import { CheckDiamond } from "@/app/components/svgs/svg";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import { Skeleton } from "@/components/ui/skeleton";
import type { DataState } from "@/app/components/ui/states";
import SalesTrendChart from "./SalesTrendChart";
import { salesTrendData } from "./salesTrend.data";

const filters = ["week", "month", "year"];

type SalesTrendProps = {
  state?: DataState;
};

const SalesTrend = ({ state = "default" }: SalesTrendProps) => {
  const [filter, setFilter] = useState<"week" | "month" | "year">("month");

  return (
    <div
      aria-busy={state === "loading"}
      className="p-6 bg-white border border-grey-50 rounded-xl flex flex-col gap-5 w-full"
    >
      <div className="flex flex-col md:flex-row items-start md:items-center w-full justify-between gap-4">
        <div className="flex flex-col ">
          <p className="body-large-medium text-black">Sales Trend</p>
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

      {/* Chart */}
      {state === "loading" ? (
        <Skeleton className="h-72 w-full rounded-xl bg-grey-50" />
      ) : state === "empty" ? (
        <EmptyState
          icon={ChartNoAxesColumn}
          title="No sales trend yet"
          description="Once sales are recorded, your revenue progression will appear here."
        />
      ) : state === "error" ? (
        <ErrorState description="We couldn't load your sales trend." />
      ) : (
        <>
          <SalesTrendChart data={salesTrendData} />

          {/* Insight */}
          <div className="bg-grey-50 py-2.5 px-4 rounded-lg flex flex-col lg:flex-row lg:items-center justify-between gap-2">
            <p className="body-xsmall-regular text-grey-400 max-w-90 flex items-center gap-1">
              <CheckDiamond className="text-blue-500" />
              Highest single sales day was Saturday 26th (₦410,000)
            </p>

            <p className="text-black text-[11px] leading-3.25 tracking-[0.06] font-semibold ">
              Reconciled POS & Cash
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default SalesTrend;
