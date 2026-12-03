"use client";
import { CheckDiamond } from "@/app/components/svgs/svg";
import { useState } from "react";
import SalesTrendChart from "./SalesTrendChart";

const filters = ["week", "month", "year"];

const SalesTrend = () => {
  const [filter, setFilter] = useState<"week" | "month" | "year">("month");
  return (
    <div className="p-6 bg-white border border-grey-50 rounded-xl flex flex-col gap-5 w-full">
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
      <SalesTrendChart
        data={[
          { month: "Jan", sales: 1_900_000 },
          { month: "Feb", sales: 2_100_000 },
          { month: "Mar", sales: 2_200_000 },
          { month: "Apr", sales: 1_800_000 },
          { month: "May", sales: 2_500_000 },
          { month: "Jun", sales: 2_300_000 },
          { month: "Jul", sales: 2_000_000 },
          { month: "Aug", sales: 2_800_000 },
          { month: "Sep", sales: 3_400_000 },
          { month: "Oct", sales: 4_400_000 },
          { month: "Nov", sales: 3_900_000 },
          { month: "Dec", sales: 3_300_000 },
        ]}
      />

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
    </div>
  );
};

export default SalesTrend;
