"use client";

import { usePreviewState } from "@/app/components/ui/usePreviewState";
import InventorySummary from "./components/inventory-summary/InventorySummary";
import RecentPurchasesCard from "./components/recent-purchases/RecentPurchasesCard";
import RestockRecommendations from "./components/restock-recommendations/RestockRecommendations";
import StockLevelCard from "./components/stock-level/StockLevelCard";
import InventoryHeader from "./components/inventory-header/InventoryHeader";

type InventoryContentProps = {
  previewStates?: boolean;
};

const InventoryContent = ({ previewStates = false }: InventoryContentProps) => {
  const state = usePreviewState(previewStates);

  return (
    <div className="flex w-full flex-col gap-5.5 items-stretch">
      <InventoryHeader />

      <InventorySummary state={state} />

      <RestockRecommendations state={state} />

      <StockLevelCard state={state} />

      <RecentPurchasesCard state={state} />
    </div>
  );
};

export default InventoryContent;
