"use client";
import { Calendar, ChevronDown, HideShow } from "@/app/components/svgs/svg";
import Button from "@/app/components/ui/Button";
import { Plus } from "lucide-react";
import { useState } from "react";
import StatCard from "../dashboard/components/StatCard";
import RecentSalesTable from "./components/RecentSalesTable";

const filters = ["week", "month", "year"];
const Page = () => {
  const [filter, setFilter] = useState<"week" | "month" | "year">("month");
  return (
    <div className="w-full flex flex-col gap-8 items-start">
      <div className="flex w-full flex-col gap-5.75 items-stretch">
        {/* Header */}
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col gap-1.5 items-start">
            <h5 className="text-black font-semibold">Expenses</h5>
            <p className="body-xsmall-medium text-grey-300">
              Business, personal and owner withdrawals, kept apart.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <button className="flex items-center gap-2 px-2.5 py-2 bg-white border border-[#e7e7e7] body-xsmall-medium text-black rounded-xl">
              <Calendar className="text-grey-400" />
              This Month (October)
              <ChevronDown className="text-grey-400" />
            </button>
            <Button variant="primary" size="sm" leadingIcon={<Plus />}>
              Add expense
            </Button>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard
            title="Total expenses"
            value="₦1.11M"
            bottom={
              <p className="body-xsmall-regular rounded-full text-green-400 ">
                -10.7% vs previous 30 days
              </p>
            }
          />
          <StatCard
            title="Business operating"
            value="₦700,500"
            bottom={
              <p className="body-xsmall-regular rounded-full text-red-500 ">
                +13.7% vs previous 30 days
              </p>
            }
          />
          <StatCard
            title="Personal expenses"
            value="₦134,400"
            bottom={
              <p className="body-xsmall-regular rounded-full text-green-400 ">
                -54.1% vs previous 30 days
              </p>
            }
          />
          <StatCard
            title="Owner withdrawals"
            value="₦280,000"
            bottom={
              <p className="body-xsmall-regular rounded-full text-green-400 ">
                -17.6% vs previous 30 days
              </p>
            }
          />
        </div>

        {/* Expense details */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* Expense trend */}
          <div className="p-6 bg-white border border-grey-50 rounded-xl flex flex-col gap-5 w-full lg:col-span-3">
            <div className="flex items-center w-full justify-between">
              <div className="flex flex-col ">
                <p className="body-large-medium text-black">Expense trend</p>
                <p className="text-[12px] text-grey-400 leading-4">
                  Revenue progression across October batches
                </p>
              </div>

              {/* Tab */}
              <div className="bg-[#f9f9f9] rounded-xl px-5 py-0.75 flex items-center gap-2.5">
                {filters.map((f) => (
                  <button
                    className={`rounded-lg px-4 capitalize py-1.5 ${filter === f ? "text-white bg-blue-500 body-small-medium shadow-[0px_1px_2px_0px_#0000000D]" : "text-grey-400 body-xsmall-medium"}`}
                    onClick={() => setFilter(f as "week" | "month" | "year")}
                    key={f}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Top cats */}
          <div className="p-6 bg-white border border-grey-50 rounded-xl flex flex-col gap-5 w-full lg:col-span-2">
            <div className="flex items-center w-full justify-between">
              <div className="flex flex-col ">
                <p className="body-large-medium text-black">Top Expense Categories</p>
                <p className="text-[12px] text-grey-400 leading-4">
                  Highest operational cash drainer
                </p>
              </div>

              <button>
                <HideShow className="text-blue-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Recent outflow ledger */}
        <RecentSalesTable />
      </div>
    </div>
  );
};

export default Page;
