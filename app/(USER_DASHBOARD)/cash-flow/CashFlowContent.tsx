"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { DataState } from "@/app/components/ui/states";
import { usePreviewState } from "@/app/components/ui/usePreviewState";
import { resolveBusinessId } from "@/app/lib/api/businesses";
import { authEnabled } from "@/app/lib/api/config";
import { moneyNumber } from "@/app/lib/api/dashboard";
import { fetchOverview, type OverviewPayload } from "@/app/lib/api/overview";
import CashInAndOut from "./components/cash-in-and-out/CashInAndOut";
import CashFlowHeader from "./components/cash-flow-header/CashFlowHeader";
import CashFlowSummary from "./components/cash-flow-summary/CashFlowSummary";
import FromProfitToCash from "./components/from-profit-to-cash/FromProfitToCash";
import WhatToDo from "./components/what-to-do/WhatToDo";
import WhoOwesYou from "./components/who-owes-you/WhoOwesYou";

type CashFlowContentProps = {
  previewStates?: boolean;
};

const CashFlowContent = ({ previewStates = false }: CashFlowContentProps) => {
  const preview = usePreviewState(previewStates);
  const router = useRouter();
  const [previewMode, setPreviewMode] = useState(previewStates);
  const [liveState, setLiveState] = useState<DataState>("loading");
  const [overview, setOverview] = useState<OverviewPayload | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!previewStates) {
      setPreviewMode(new URLSearchParams(window.location.search).has("preview"));
    }
  }, [previewStates]);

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
        const data = await fetchOverview();
        if (cancelled) return;
        setOverview(data);
        const active =
          moneyNumber(data.cash_in) !== 0 ||
          moneyNumber(data.cash_out) !== 0 ||
          moneyNumber(data.net_profit) !== 0 ||
          moneyNumber(data.cash_balance) !== 0;
        setLiveState(active ? "default" : "empty");
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Could not load cash flow");
        setLiveState("error");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [previewMode, router]);

  const state = previewMode ? preview : liveState;

  return (
    <div className="flex w-full flex-col gap-5.5 items-stretch">
      <CashFlowHeader />

      {error && state === "error" ? (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}

      <CashFlowSummary state={state} overview={overview} />

      <div className="w-full grid grid-cols-1 lg:grid-cols-5 gap-4">
        <CashInAndOut state={state} />
        <FromProfitToCash state={state} bridge={overview?.cash_bridge} />
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-5 gap-4">
        <WhoOwesYou state={state} />
        <WhatToDo state={state} />
      </div>
    </div>
  );
};

export default CashFlowContent;
