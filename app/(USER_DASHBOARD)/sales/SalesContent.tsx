"use client";

import { useState } from "react";
import { usePreviewState } from "@/app/components/ui/usePreviewState";
import { BestSellingProductsCard } from "./components/best-selling-products";
import RecentSalesCard from "./components/recent-sales/RecentSalesCard";
import AddSaleModal from "./components/sales-header/AddSaleModal";
import SalesHeader from "./components/sales-header/SalesHeader";
import SalesSummary from "./components/sales-summary/SalesSummary";
import SalesTrend from "./components/sales-trend/SalesTrend";

type SalesContentProps = {
  previewStates?: boolean;
};

const SalesContent = ({ previewStates = false }: SalesContentProps) => {
  const state = usePreviewState(previewStates);
  const [showAddSales, setShowAddSales] = useState(false);

  return (
    <div className="flex w-full flex-col gap-5.75 items-stretch">
      <SalesHeader onAddSale={() => setShowAddSales(true)} />
      <AddSaleModal open={showAddSales} onOpenChange={setShowAddSales} />

      <SalesSummary state={state} />

      <SalesTrend state={state} />

      <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <BestSellingProductsCard state={state} />
        </div>
        <div className="lg:col-span-7">
          <RecentSalesCard state={state} />
        </div>
      </div>
    </div>
  );
};

export default SalesContent;
