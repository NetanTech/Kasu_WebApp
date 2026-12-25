import StatCards, { type StatCardItem } from "@/app/components/ui/StatCards";
import type { DataState } from "@/app/components/ui/states";
import { inventoryStats } from "./inventorySummary.data";

type InventorySummaryProps = {
  state?: DataState;
  /** Live summary cards. When omitted, the section shows the demo figures. */
  items?: StatCardItem[];
};

const InventorySummary = ({ state = "default", items }: InventorySummaryProps) => (
  <StatCards items={items ?? inventoryStats} columns={4} state={state} />
);

export default InventorySummary;
