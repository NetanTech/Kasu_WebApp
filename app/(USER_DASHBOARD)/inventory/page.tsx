import React from "react";
import StatCard from "../dashboard/components/StatCard";
import { Calendar, ChevronDown } from "@/app/components/svgs/svg";
import { Plus } from "lucide-react";
import Button from "@/app/components/ui/Button";
import RestockRecommendations from "./components/restock-recommendations/RestockRecommendations";
import StockLevelCard from "./components/stock-level/StockLevelCard";
import RecentPurchasesCard from "./components/recent-purchases/RecentPurchasesCard";

const Page = () => {
  return (
    <div className="w-full flex flex-col gap-8 items-start">
      <div className="flex w-full flex-col gap-5.5 items-stretch">
        <div className="flex flex-col lg:flex-row lg:items-center items-start gap-3 justify-between w-full">
          <div className="flex flex-col gap-1.5 items-start">
            <h5 className="text-black font-semibold">Inventory</h5>
            <p className="body-xsmall-medium text-grey-300">
              Stock on hand, how long it will last, and what to buy next.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <button className="flex items-center gap-2 px-2.5 py-2 bg-white border border-[#e7e7e7] body-xsmall-medium text-black rounded-xl">
              <Calendar className="text-grey-400" />
              This Month (October)
              <ChevronDown className="text-grey-400" />
            </button>
            <Button
              size="sm"
              variant="primary"
              className="bg-white border border-[#e7e7e7] hover:backdrop-blur-sm hover:bg-white/50 hover:text-white focus-within:text-white text-blue-700"
            >
              Count Stock
            </Button>
            <Button variant="primary" size="sm" leadingIcon={<Plus />}>
              Add Stock
            </Button>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 w-full">
          <StatCard
            title="Inventory value"
            value="₦11.11M"
            bottom={
              <p className="text-grey-300 body-xsmall-regular">
                At latest purchase cost
              </p>
            }
          />
          <StatCard
            title="Need reordering"
            value="0"
            bottom={
              <p className="text-grey-300 body-xsmall-regular">
                Under 10 days left
              </p>
            }
          />
          <StatCard
            title="Fastest mover"
            value="Rice"
            bottom={
              <p className="text-grey-300 body-xsmall-regular">
                0.8 units a day
              </p>
            }
          />
          <StatCard
            title="Average stock cover"
            value="95 Days"
            bottom={
              <p className="text-grey-300 body-xsmall-regular">
                At current sales pace
              </p>
            }
          />
        </div>

        <RestockRecommendations />

        <StockLevelCard />

        <RecentPurchasesCard />
      </div>
    </div>
  );
};

export default Page;
