import Link from "next/link";
import { Gauge } from "lucide-react";
import { ArrowRight3 } from "@/app/components/svgs/svg";
import { Skeleton } from "@/components/ui/skeleton";
import StatusChip from "@/app/components/ui/StatusChip";
import BusinessDetailEmptyState from "./BusinessDetailEmptyState";
import BusinessDetailErrorState from "./BusinessDetailErrorState";
import type { BusinessDetailState } from "./businessDetails.types";
import ScoreGauge from "./ScoreGuage";

type BusinessHealthScoreProps = {
  state?: BusinessDetailState;
};

const BusinessHealthSkeleton = () => (
  <div className="flex min-h-52 flex-1 flex-col gap-3.75">
    <div className="flex w-full items-center justify-center py-1">
      <Skeleton className="h-25 w-37.5 rounded-t-full bg-grey-50" />
    </div>

    <div className="flex w-full items-center gap-2">
      {Array.from({ length: 3 }).map((_, index) => (
        <Skeleton
          key={index}
          className="h-14 flex-1 rounded-lg bg-grey-50"
        />
      ))}
    </div>

    <Skeleton className="h-5 w-28 bg-grey-50" />
  </div>
);

const BusinessHealthScore = ({
  state = "default",
}: BusinessHealthScoreProps) => {
  return (
    <div
      aria-busy={state === "loading"}
      className="flex w-full flex-col gap-3.75 rounded-lg border border-[#e7e7e7e7] bg-white p-5"
    >
      {/* Panel Header */}
      <div className="flex w-full items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <p className="body-medium-semibold text-black">
            Business health score
          </p>
          <p className="body-xsmall-regular text-grey-300">
            A quick read on revenue, cash flow and inventory
          </p>
        </div>

        {state === "loading" ? (
          <Skeleton className="h-6 w-24 shrink-0 rounded-full bg-grey-50" />
        ) : state === "default" ? (
          <StatusChip type="pending">Fair, improving</StatusChip>
        ) : null}
      </div>

      {state === "loading" ? (
        <BusinessHealthSkeleton />
      ) : state === "empty" ? (
        <BusinessDetailEmptyState
          icon={Gauge}
          title="No health score yet"
          description="Once enough sales and expense data is recorded, your business health score will appear here."
        />
      ) : state === "error" ? (
        <BusinessDetailErrorState description="We couldn't load your business health score." />
      ) : (
        <>
          <div className="flex w-full items-center justify-center">
            <ScoreGauge value={72} sweep={180} />
          </div>

          {/* Dimensions */}
          <div className="flex w-full items-center gap-2">
            <div className="flex w-full flex-1 flex-col gap-2 rounded-lg bg-[#f9f9f9] px-3 py-2">
              <p className="body-xxsmall-regular text-grey-300">Revenue</p>
              <p className="body-xsmall-semibold text-green-600">Strong</p>
            </div>
            <div className="flex w-full flex-1 flex-col gap-2 rounded-lg bg-[#f9f9f9] px-3 py-2">
              <p className="body-xxsmall-regular text-grey-300">Cash flow</p>
              <p className="body-xsmall-semibold text-yellow-700">
                Stretched
              </p>
            </div>
            <div className="flex w-full flex-1 flex-col gap-2 rounded-lg bg-[#f9f9f9] px-3 py-2">
              <p className="body-xxsmall-regular text-grey-300">Inventory</p>
              <p className="body-xsmall-semibold text-green-600">Solid</p>
            </div>
          </div>

          {/* Link */}
          <Link
            href="/inventory"
            className="body-small-semibold flex items-center gap-1 text-blue-500"
          >
            View breakdown
            <ArrowRight3 />
          </Link>
        </>
      )}
    </div>
  );
};

export default BusinessHealthScore;
