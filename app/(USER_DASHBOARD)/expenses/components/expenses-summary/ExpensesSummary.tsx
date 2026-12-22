import StatCards, { type StatCardItem } from "@/app/components/ui/StatCards";
import type { DataState } from "@/app/components/ui/states";
import { expensesStats } from "./expensesSummary.data";

type ExpensesSummaryProps = {
  state?: DataState;
  /** Live figures from the API. When omitted, the card shows the demo figures. */
  stats?: StatCardItem[];
};

const ExpensesSummary = ({ state = "default", stats }: ExpensesSummaryProps) => (
  <StatCards items={stats ?? expensesStats} columns={4} state={state} />
);

export default ExpensesSummary;
