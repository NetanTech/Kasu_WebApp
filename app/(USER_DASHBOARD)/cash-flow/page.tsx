import { Calendar, ChevronDown } from "@/app/components/svgs/svg";
import StatCard from "../dashboard/components/StatCard";
import CashInAndOut from "./components/CashInAndOut";
import FromProfitToCash from "./components/FromProfitToCash";
import WhoOwesYou from "./components/WhoOwesYou";
import WhatToDo from "./components/WhatToDo";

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

          <div className="flex items-center gap-6">
            <button
              type="button"
              className="flex items-center gap-2 px-2.5 py-2 bg-white border border-[#e7e7e7] body-xsmall-medium text-black rounded-xl"
            >
              <Calendar className="text-grey-400" />
              This Month (October)
              <ChevronDown className="text-grey-400" />
            </button>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 w-full">
          <StatCard
            title="Cash received"
            value="₦3.66M"
            bottom={
              <p className="text-red-500 body-xsmall-regular">
                -27.2% vs previous 30 days
              </p>
            }
          />
          <StatCard
            title="Cash spent"
            value="₦5.41M"
            bottom={
              <p className="text-green-500 body-xsmall-regular">
                -7.8% vs previous 30 days
              </p>
            }
          />
          <StatCard
            title="Net cash movement"
            value="−₦1.75M"
            bottom={
              <p className="text-grey-300 body-xsmall-regular">
                Before: −₦841,519
              </p>
            }
          />
          <StatCard
            title="Owed by customers"
            value="₦919,122"
            bottom={
              <p className="text-grey-300 body-xsmall-regular">6 customers</p>
            }
          />
        </div>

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
