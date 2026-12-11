"use client";

import type { ReactNode } from "react";
import { usePreviewState } from "@/app/components/ui/usePreviewState";
import BusinessDetailsSection from "./components/businessDetails/BusinessDetailsSection";
import DashboardSummary from "./components/dashboardSummary/DashboardSummary";
import KeyRecommendationsTable from "./components/recommendationTable/KeyRecommendationsTable";
import RevenueAndProfit from "./components/revenueAndProfit/RevenueAndProfit";

type DashboardContentProps = {
  header: ReactNode;
};

const DashboardContent = ({ header }: DashboardContentProps) => {
  const state = usePreviewState();

  return (
    <div className="flex w-full flex-col items-start gap-8">
      <DashboardSummary header={header} state={state} />
      <RevenueAndProfit state={state} />
      <BusinessDetailsSection state={state} />
      <KeyRecommendationsTable state={state} />
    </div>
  );
};

export default DashboardContent;
