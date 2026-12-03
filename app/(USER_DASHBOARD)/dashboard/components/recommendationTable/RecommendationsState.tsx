import { ClipboardList } from "lucide-react";
import { cn } from "@/lib/utils";

type RecommendationsEmptyStateProps = {
  className?: string;
};

export const RecommendationsEmptyState = ({
  className,
}: RecommendationsEmptyStateProps) => (
  <div
    className={cn(
      "flex min-h-56 flex-col items-center justify-center gap-3  px-6 py-10 text-center",
      className,
    )}
  >
    <div className="flex size-11 items-center justify-center rounded-full bg-blue-50 text-blue-500">
      <ClipboardList size={22} strokeWidth={1.8} aria-hidden />
    </div>

    <div className="flex flex-col gap-1">
      <p className="body-small-medium text-black">
        No recommendations right now
      </p>
      <p className="body-xsmall-regular max-w-80 text-grey-400">
        When Kasu spots a margin, cash-flow, or inventory issue, it will show
        up here.
      </p>
    </div>
  </div>
);

type RecommendationsErrorStateProps = {
  className?: string;
};

export const RecommendationsErrorState = ({
  className,
}: RecommendationsErrorStateProps) => (
  <div
    role="alert"
    className={cn(
      "flex min-h-56 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-error-100 bg-error-50/40 px-6 py-10 text-center",
      className,
    )}
  >
    <p className="text-2xl leading-none font-semibold text-error-500">--</p>
    <p className="body-xsmall-regular max-w-80 text-grey-400">
      We couldn&apos;t load your recommendations. Try again in a moment.
    </p>
  </div>
);
