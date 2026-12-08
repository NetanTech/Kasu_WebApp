import StatCards from "@/app/components/ui/StatCards";
import type { DataState } from "@/app/components/ui/states";
import { inventoryStats } from "./inventorySummary.data";

type InventorySummaryProps = {
  state?: DataState;
};

const InventorySummary = ({ state = "default" }: InventorySummaryProps) => (
  <StatCards items={inventoryStats} columns={4} state={state} />
);

export default InventorySummary;
