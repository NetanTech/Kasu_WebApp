import StatCards from "@/app/components/ui/StatCards";
import type { DataState } from "@/app/components/ui/states";
import { expensesStats } from "./expensesSummary.data";

type ExpensesSummaryProps = {
  state?: DataState;
};

const ExpensesSummary = ({ state = "default" }: ExpensesSummaryProps) => (
  <StatCards items={expensesStats} columns={4} state={state} />
);

export default ExpensesSummary;
