import StatCards, { type StatCardItem } from "@/app/components/ui/StatCards";
import type { DataState } from "@/app/components/ui/states";
import { customersStats } from "./customersSummary.data";

type CustomersSummaryProps = {
  state?: DataState;
  /** Live figures from the API. When omitted, the card shows the demo figures. */
  stats?: StatCardItem[];
};

const CustomersSummary = ({ state = "default", stats }: CustomersSummaryProps) => (
  <StatCards items={stats ?? customersStats} columns={4} state={state} />
);

export default CustomersSummary;
