export type ExpenseType = "Business" | "Personal" | "Owner withdrawal";

export type ExpenseFilter =
  | "All"
  | "Business"
  | "Personal"
  | "Withdrawals"
  | "Need Review";

export interface ExpenseEntry {
  id: string;
  date: string;
  description: string;
  category: string;
  type: ExpenseType;
  amount: number;
  needsReview?: boolean;
}

export const expenseColumns = ["Date", "Description", "Type", "Amount"] as const;

export const expenseFilters: ReadonlyArray<{
  label: string;
  value: ExpenseFilter;
}> = [
  { label: "All", value: "All" },
  { label: "Business", value: "Business" },
  { label: "Personal", value: "Personal" },
  { label: "Withdrawals", value: "Withdrawals" },
  { label: "Need Review (4)", value: "Need Review" },
];

export const recentOutflows: ExpenseEntry[] = [
  {
    id: "expense-1",
    date: "11-04",
    description: "Pos & transfer",
    category: "Bank charges",
    type: "Business",
    amount: 2_000,
  },
  {
    id: "expense-2",
    date: "11-04",
    description: "Nylon & sacks",
    category: "Packaging",
    type: "Business",
    amount: 5_000,
  },
  {
    id: "expense-3",
    date: "11-04",
    description: "WhatsApp ads",
    category: "Marketing",
    type: "Business",
    amount: 9_000,
  },
  {
    id: "expense-4",
    date: "11-04",
    description: "Electricity & diesel",
    category: "Utilities",
    type: "Business",
    amount: 9_600,
  },
  {
    id: "expense-5",
    date: "11-04",
    description: "Delivery transport",
    category: "Transport",
    type: "Business",
    amount: 16_000,
  },
  {
    id: "expense-6",
    date: "11-02",
    description: "Unknown POS debit",
    category: "Uncategorized",
    type: "Business",
    amount: 17_000,
    needsReview: true,
  },
  {
    id: "expense-7",
    date: "11-03",
    description: "Household food",
    category: "Household",
    type: "Personal",
    amount: 19_000,
  },
  {
    id: "expense-8",
    date: "11-03",
    description: "Owner cash",
    category: "Owner withdrawal",
    type: "Owner withdrawal",
    amount: 119_000,
  },
];

const TYPE_FILTERS: Record<
  Exclude<ExpenseFilter, "All" | "Need Review">,
  ExpenseType
> = {
  Business: "Business",
  Personal: "Personal",
  Withdrawals: "Owner withdrawal",
};

export const filterExpenses = (
  expenses: ExpenseEntry[],
  filter: ExpenseFilter,
): ExpenseEntry[] => {
  if (filter === "Need Review") {
    return expenses.filter((expense) => expense.needsReview);
  }
  if (filter === "All") {
    return expenses;
  }
  return expenses.filter((expense) => expense.type === TYPE_FILTERS[filter]);
};

export const formatNaira = (amount: number) =>
  `₦${amount.toLocaleString("en-NG")}`;
