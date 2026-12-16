"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { DataState } from "@/app/components/ui/states";
import { usePreviewState } from "@/app/components/ui/usePreviewState";
import { resolveBusinessId } from "@/app/lib/api/businesses";
import { authEnabled } from "@/app/lib/api/config";
import {
  fetchDashboard,
  moneyNumber,
  pctNumber,
  type DashboardPayload,
} from "@/app/lib/api/dashboard";
import BusinessDetailsSection from "./components/businessDetails/BusinessDetailsSection";
import DashboardSummary from "./components/dashboardSummary/DashboardSummary";
import type { DashboardStatValues } from "./components/dashboardSummary/DashboardStats";
import KeyRecommendationsTable from "./components/recommendationTable/KeyRecommendationsTable";
import RevenueAndProfit from "./components/revenueAndProfit/RevenueAndProfit";

type DashboardContentProps = {
  header: ReactNode;
};

function toStatValues(data: DashboardPayload): DashboardStatValues {
  const h = data.headline;
  const ch = data.change_vs_previous_pct;
  return {
    revenue: moneyNumber(h.revenue),
    grossProfit: moneyNumber(h.gross_profit),
    expenses: moneyNumber(h.operating_expenses),
    netProfit: moneyNumber(h.net_profit),
    cashBalance: moneyNumber(h.cash_balance),
    grossMarginPct: pctNumber(h.gross_margin_pct),
    revenueChangePct: pctNumber(ch.revenue),
    expensesChangePct: pctNumber(ch.operating_expenses),
    netProfitChangePct: pctNumber(ch.net_profit),
    confidenceLevel: data.confidence?.level,
  };
}

const DashboardContent = ({ header }: DashboardContentProps) => {
  const preview = usePreviewState();
  const router = useRouter();
  const [previewMode, setPreviewMode] = useState(false);
  const [liveState, setLiveState] = useState<DataState>("loading");
  const [stats, setStats] = useState<DashboardStatValues | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setPreviewMode(new URLSearchParams(window.location.search).has("preview"));
  }, []);

  useEffect(() => {
    if (previewMode || !authEnabled()) {
      if (!authEnabled()) setLiveState("empty");
      return;
    }

    let cancelled = false;

    (async () => {
      setLiveState("loading");
      setError(null);
      try {
        const businessId = await resolveBusinessId();
        if (!businessId) {
          router.replace("/onboarding");
          return;
        }
        const data = await fetchDashboard(businessId);
        if (cancelled) return;
        setDashboard(data);
        setStats(toStatValues(data));
        const hasActivity =
          moneyNumber(data.headline.revenue) !== 0 ||
          moneyNumber(data.headline.operating_expenses) !== 0 ||
          moneyNumber(data.headline.net_profit) !== 0 ||
          moneyNumber(data.headline.cash_balance) !== 0;
        setLiveState(hasActivity ? "default" : "empty");
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Could not load dashboard");
        setLiveState("error");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [router, previewMode]);

  const state = previewMode ? preview : liveState;

  return (
    <div className="flex w-full flex-col items-start gap-8">
      {error && state === "error" ? (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}
      <DashboardSummary header={header} state={state} values={stats} />
      <RevenueAndProfit state={state} />
      <BusinessDetailsSection state={state} data={dashboard} />
      <KeyRecommendationsTable state={state} />
    </div>
  );
};

export default DashboardContent;
