import { Calendar, ChevronDown } from "@/app/components/svgs/svg";
import StatCards, { type StatCardItem } from "@/app/components/ui/StatCards";
import { formatNaira, formatPercent } from "@/lib/formatters";
import CashInAndOut from "./components/CashInAndOut";
import FromProfitToCash from "./components/FromProfitToCash";
import WhoOwesYou from "./components/WhoOwesYou";
import WhatToDo from "./components/WhatToDo";

const stats: StatCardItem[] = [
  {
    title: "Cash received",
    value: 3_660_000,
    valueFormat: { kind: "currency", compact: true },
    bottom: (
      <p className="text-red-500 body-xsmall-regular">
        {formatPercent(-27.2, { decimals: 1 })} vs previous 30 days
      </p>
    ),
  },
  {
    title: "Cash spent",
    value: 5_410_000,
    valueFormat: { kind: "currency", compact: true },
    bottom: (
      <p className="text-green-500 body-xsmall-regular">
        {formatPercent(-7.8, { decimals: 1 })} vs previous 30 days
      </p>
    ),
  },
  {
    title: "Net cash movement",
    value: 1_750_000,
    valueFormat: { kind: "currency", compact: true, prefix: "−" },
    bottom: (
      <p className="text-grey-300 body-xsmall-regular">
        Before: −{formatNaira(841_519, { compact: true })}
      </p>
    ),
  },
  {
    title: "Owed by customers",
    value: 919_122,
    valueFormat: { kind: "currency", compact: true },
    bottom: (
      <p className="text-grey-300 body-xsmall-regular">6 customers</p>
    ),
  },
];

const Page = () => {
  return (
    <div className="w-full flex flex-col gap-8 items-start">
      <div className="flex w-full flex-col gap-5.5 items-stretch">
        <div className="flex flex-col lg:flex-row lg:items-center items-start gap-3 justify-between w-full">
          <div className="flex flex-col gap-1.5 items-start">
            <h5 className="text-black font-semibold">Cash flow</h5>
            <p className="body-xsmall-medium text-grey-300">
              Profit is not the same as cash. See what is really in hand
            </p>
          </div>

          <div className="flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:w-fit lg:gap-6">
            <button className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#e7e7e7] bg-white px-2.5 py-2 body-xsmall-medium text-black lg:w-fit">
              <Calendar className="text-grey-400" />
              This Month (October)
              <ChevronDown className="text-grey-400" />
            </button>
          </div>
        </div>

        {/* Stat Cards */}
        <StatCards items={stats} columns={4} />

        {/* Owing details */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-5 gap-4">
          
          <CashInAndOut />

          <FromProfitToCash />
        </div>

        {/* Who owes */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-5 gap-4">
          <WhoOwesYou />
          <WhatToDo />
        </div>
      </div>
    </div>
  );
};

export default Page;
