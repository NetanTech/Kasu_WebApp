"use client";

import { usePreviewState } from "@/app/components/ui/usePreviewState";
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
  const state = usePreviewState(previewStates);

  return (
    <div className="flex w-full flex-col gap-5.5 items-stretch">
      <CashFlowHeader />

      <CashFlowSummary state={state} />

      {/* Owing details */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-5 gap-4">
        <CashInAndOut state={state} />

        <FromProfitToCash state={state} />
      </div>

      {/* Who owes */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-5 gap-4">
        <WhoOwesYou state={state} />
        <WhatToDo state={state} />
      </div>
    </div>
  );
};

export default CashFlowContent;
