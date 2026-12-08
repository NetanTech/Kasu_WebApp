"use client";

import { useState } from "react";
import { usePreviewState } from "@/app/components/ui/usePreviewState";
import AddExpenseModal from "./components/expenses-header/AddExpenseModal";
import ExpensesHeader from "./components/expenses-header/ExpensesHeader";
import ExpensesSummary from "./components/expenses-summary/ExpensesSummary";
import ExpenseTrend from "./components/expense-trend/ExpenseTrend";
import RecentOutflowLedger from "./components/recent-outflow/RecentOutflowLedger";
import TopExpenseCategories from "./components/top-categories/TopExpenseCategories";

type ExpensesContentProps = {
  previewStates?: boolean;
};

const ExpensesContent = ({ previewStates = false }: ExpensesContentProps) => {
  const state = usePreviewState(previewStates);
  const [showAddExpenses, setShowAddExpenses] = useState(false);

  return (
    <div className="flex w-full flex-col gap-5.75 items-stretch">
      <ExpensesHeader onAddExpense={() => setShowAddExpenses(true)} />
      <AddExpenseModal
        open={showAddExpenses}
        onOpenChange={setShowAddExpenses}
      />

      <ExpensesSummary state={state} />

      <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ExpenseTrend state={state} />
        </div>
        <div className="lg:col-span-5">
          <TopExpenseCategories state={state} />
        </div>
      </div>

      <RecentOutflowLedger state={state} />
    </div>
  );
};

export default ExpensesContent;
