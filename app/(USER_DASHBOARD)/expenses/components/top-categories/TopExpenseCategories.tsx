import { PieChart } from "lucide-react";
import { HideShow } from "@/app/components/svgs/svg";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import type { DataState } from "@/app/components/ui/states";
import { Skeleton } from "@/components/ui/skeleton";

type TopExpenseCategoriesProps = {
  state?: DataState;
};

const TopExpenseCategories = ({
  state = "default",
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
    ) : null}
  </div>
);

export default TopExpenseCategories;
