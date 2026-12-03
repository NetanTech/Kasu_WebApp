"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { StatCardState } from "@/app/components/ui/StatCard";
import BusinessDetailsSection from "./components/businessDetails/BusinessDetailsSection";
import DashboardSummary from "./components/dashboardSummary/DashboardSummary";
import KeyRecommendationsTable from "./components/recommendationTable/KeyRecommendationsTable";
import RevenueAndProfit from "./components/revenueAndProfit/RevenueAndProfit";

type DashboardContentProps = {
  header: ReactNode;
  /** Temporary preview: show loading, then the empty state for every section. */
  previewStates?: boolean;
};

const DashboardContent = ({
  header,
  previewStates = false,
}: DashboardContentProps) => {
  const [previewState, setPreviewState] = useState<StatCardState>("loading");

  useEffect(() => {
    if (!previewStates) return;

    const timeout = window.setTimeout(() => setPreviewState("empty"), 1000);

    return () => window.clearTimeout(timeout);
  }, [previewStates]);

  const state = previewStates ? previewState : "default";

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
