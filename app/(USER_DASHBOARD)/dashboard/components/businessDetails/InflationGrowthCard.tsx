import { TrendingUp } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import StatusChip from "@/app/components/ui/StatusChip";
import BusinessDetailEmptyState from "./BusinessDetailEmptyState";
import BusinessDetailErrorState from "./BusinessDetailErrorState";
import type { BusinessDetailState } from "./businessDetails.types";

type InflationGrowthCardProps = {
  state?: BusinessDetailState;
};

const InflationGrowthSkeleton = () => (
  <div className="flex min-h-52 flex-1 flex-col gap-3.75">
    <Skeleton className="h-16 w-full rounded-lg bg-grey-50" />

    {Array.from({ length: 2 }).map((_, index) => (
      <div key={index} className="flex flex-col gap-1.5">
        <div className="flex w-full items-center justify-between">
          <Skeleton className="h-4 w-28 bg-grey-50" />
          <Skeleton className="h-4 w-12 bg-grey-50" />
        </div>
        <Skeleton className="h-3 w-full rounded-md bg-grey-50" />
      </div>
    ))}

    <Skeleton className="h-12 w-full rounded-lg bg-grey-50" />
  </div>
);

const InflationGrowthCard = ({
  state = "default",
}: InflationGrowthCardProps) => {
  return (
    <div
      aria-busy={state === "loading"}
      className="flex w-full flex-col gap-3.75 rounded-lg border border-[#e7e7e7e7] bg-white p-5"
    >
      {/* Panel Header */}
      <div className="flex w-full items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <p className="body-medium-semibold text-black">
            Growth after inflation
          </p>
          <p className="body-xsmall-regular text-grey-300">
            Is the business really growing?
          </p>
        </div>

        {state === "loading" ? (
          <Skeleton className="h-6 w-24 shrink-0 rounded-full bg-grey-50" />
        ) : state === "default" ? (
          <StatusChip type="successful">Real growth</StatusChip>
        ) : null}
      </div>

      {state === "loading" ? (
        <InflationGrowthSkeleton />
      ) : state === "empty" ? (
        <BusinessDetailEmptyState
          icon={TrendingUp}
          title="No inflation comparison yet"
          description="Once revenue and cost data is available, real growth after inflation will appear here."
        />
      ) : state === "error" ? (
        <BusinessDetailErrorState description="We couldn't load growth after inflation." />
      ) : (
        <>
          {/* Growth */}
          <div className="flex flex-col gap-1 rounded-lg bg-blue-50 px-4 py-3">
            <p className="body-xsmall-medium text-grey-400">
              Real revenue growth
            </p>
            <h5 className="font-semibold text-blue-500">+4.3%</h5>
          </div>

          {/* Bar block */}
          <div className="flex flex-col gap-1.5">
            <div className="flex w-full items-center justify-between">
              <p className="body-xsmall-regular text-grey-400">
                Revenue growth
              </p>
              <p className="body-xsmall-semibold text-black">20.0%</p>
            </div>
            <div className="relative h-3 w-full overflow-hidden rounded-md bg-blue-200">
              <div className="absolute inset-0 h-full w-[80%] bg-blue-500" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex w-full items-center justify-between">
              <p className="body-xsmall-regular text-grey-400">
                General inflation
              </p>
              <p className="body-xsmall-semibold text-black">15.0%</p>
            </div>
            <div className="relative h-3 w-full overflow-hidden rounded-md bg-grey-50">
              <div className="absolute inset-0 h-full w-[80%] bg-grey-200" />
            </div>
          </div>

          {/* Note */}
          <div className="rounded-lg bg-yellow-50 p-3">
            <p className="body-xsmall-regular text-grey-400">
              Your input costs rose 19.7%, above general inflation.
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default InflationGrowthCard;
