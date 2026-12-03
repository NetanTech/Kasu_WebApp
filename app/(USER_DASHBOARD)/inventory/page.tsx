import StatCards, { type StatCardItem } from "@/app/components/ui/StatCards";
import { formatNumber } from "@/lib/formatters";
import InventoryHeader from "./components/InventoryHeader";
import RestockRecommendations from "./components/restock-recommendations/RestockRecommendations";
import StockLevelCard from "./components/stock-level/StockLevelCard";
import RecentPurchasesCard from "./components/recent-purchases/RecentPurchasesCard";

const stats: StatCardItem[] = [
  {
    title: "Inventory value",
    value: 11_110_000,
    valueFormat: { kind: "currency", compact: true },
    bottom: (
      <p className="text-grey-300 body-xsmall-regular">
        At latest purchase cost
      </p>
    ),
  },
  {
    title: "Need reordering",
    value: 0,
    valueFormat: { kind: "number" },
    bottom: (
      <p className="text-grey-300 body-xsmall-regular">Under 10 days left</p>
    ),
  },
  {
    title: "Fastest mover",
    value: "Rice",
    bottom: (
      <p className="text-grey-300 body-xsmall-regular">
        {formatNumber(0.8, { decimals: 1 })} units a day
      </p>
    ),
  },
  {
    title: "Average stock cover",
    value: 95,
    valueFormat: { kind: "number", suffix: " Days" },
    bottom: (
      <p className="text-grey-300 body-xsmall-regular">
        At current sales pace
      </p>
    ),
  },
];

const Page = () => {
  return (
    <div className="w-full flex flex-col gap-8 items-start">
      <div className="flex w-full flex-col gap-5.5 items-stretch">
        <InventoryHeader />

        {/* Stat Cards */}
        <StatCards items={stats} columns={4} />

        <RestockRecommendations />

        <StockLevelCard />

        <RecentPurchasesCard />
      </div>
    </div>
  );
};

export default Page;
