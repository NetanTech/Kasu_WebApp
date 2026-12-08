import StatCards from "@/app/components/ui/StatCards";
import type { DataState } from "@/app/components/ui/states";
import { cashFlowStats } from "./cashFlowSummary.data";

type CashFlowSummaryProps = {
  state?: DataState;
};

const CashFlowSummary = ({ state = "default" }: CashFlowSummaryProps) => (
  <StatCards items={cashFlowStats} columns={4} state={state} />
);

export default CashFlowSummary;
