import { ArrowRight } from "@/app/components/svgs/svg";
import { Skeleton } from "@/components/ui/skeleton";
import type { RevenueProfitState } from "./revenueProfit.types";

type RevenueProfitInsightProps = {
  text?: string;
  state?: RevenueProfitState;
};

const RevenueProfitInsight = ({
  text,
  state = "default",
}: RevenueProfitInsightProps) => {
  if (state === "loading") {
    return <Skeleton className="h-10 w-full rounded-lg bg-grey-50" />;
  }

  if (state === "error") return null;

  const hasInsight = state === "default" && Boolean(text);

  return (
    <div className="flex items-center justify-between gap-3 rounded-lg bg-grey-50 px-4 py-2.5">
      <p className="body-xsmall-regular max-w-[calc(100%-80px)]">
        {hasInsight
          ? text
          : "Insights will appear once there is data to compare."}
      </p>

      {hasInsight && (
        <button type="button" className="flex shrink-0 items-center gap-0.5">
          <p className="text-[12px] leading-4 font-medium text-grey-400">
            View driver breakdown
          </p>
          <ArrowRight size={10.67} className="text-grey-400" />
        </button>
      )}
    </div>
  );
};

export default RevenueProfitInsight;
