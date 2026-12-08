import StatCards from "@/app/components/ui/StatCards";
import type { DataState } from "@/app/components/ui/states";
import { customersStats } from "./customersSummary.data";

type CustomersSummaryProps = {
  state?: DataState;
};

const CustomersSummary = ({ state = "default" }: CustomersSummaryProps) => (
  <StatCards items={customersStats} columns={4} state={state} />
);

export default CustomersSummary;
