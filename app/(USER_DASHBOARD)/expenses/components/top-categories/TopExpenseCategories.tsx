import { PieChart } from "lucide-react";
import { HideShow } from "@/app/components/svgs/svg";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import type { DataState } from "@/app/components/ui/states";
import { Skeleton } from "@/components/ui/skeleton";
import { formatNaira, formatPercent } from "@/lib/formatters";

export type ExpenseCategoryItem = {
  category: string;
  amount: number;
  sharePct: number | null;
};

type TopExpenseCategoriesProps = {
  state?: DataState;
  /** Live categories from the API, largest first. */
  items?: ExpenseCategoryItem[];
};

const TopExpenseCategories = ({
  state = "default",
  items,
}: TopExpenseCategoriesProps) => (
  <div
    aria-busy={state === "loading"}
    className="p-6 bg-white border border-grey-50 rounded-xl flex flex-col gap-5 w-full"
  >
    <div className="flex items-center w-full justify-between">
      <div className="flex flex-col ">
        <p className="body-large-medium text-black">Top Expense Categories</p>
        <p className="text-[12px] text-grey-400 leading-4">
          Highest operational cash drainer
        </p>
      </div>

      <button type="button">
        <HideShow className="text-blue-600" />
      </button>
    </div>

    {state === "loading" ? (
      <Skeleton className="h-52 w-full rounded-xl bg-grey-50" />
    ) : state === "empty" ? (
      <EmptyState
        icon={PieChart}
        title="No categories yet"
        description="Expense categories appear once you record spending."
      />
    ) : state === "error" ? (
      <ErrorState description="We couldn't load your expense categories." />
    ) : items ? (
      <ul className="flex flex-col gap-4 w-full">
        {items.map((item) => (
          <li key={item.category} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-3">
              <p className="body-small-medium text-black">{item.category}</p>
              <p className="body-small-medium text-black">
                {formatNaira(item.amount)}
                {item.sharePct != null ? (
                  <span className="ml-2 body-xsmall-regular text-grey-300">
                    {formatPercent(item.sharePct, { decimals: 0 })}
                  </span>
                ) : null}
              </p>
            </div>
            <div className="h-1.5 w-full rounded-full bg-grey-50">
              <div
                className="h-full rounded-full bg-blue-500"
                style={{ width: `${Math.min(100, Math.max(0, item.sharePct ?? 0))}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    ) : null}
  </div>
);

export default TopExpenseCategories;
