import StatCards from "@/app/components/ui/StatCards";
import type { DataState } from "@/app/components/ui/states";
import { salesStats } from "./salesSummary.data";

type SalesSummaryProps = {
  state?: DataState;
};

const SalesSummary = ({ state = "default" }: SalesSummaryProps) => (
  <StatCards items={salesStats} columns={3} state={state} />
);

export default SalesSummary;
