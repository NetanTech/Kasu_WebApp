import { WalletCards } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import BusinessDetailEmptyState from "./BusinessDetailEmptyState";
import BusinessDetailErrorState from "./BusinessDetailErrorState";
import type { BusinessDetailState } from "./businessDetails.types";

type BusinessVsPersonalCardProps = {
  state?: BusinessDetailState;
};

const BusinessVsPersonalSkeleton = () => (
  <div className="flex min-h-52 flex-1 flex-col gap-3.75">
    <Skeleton className="h-3 w-full max-w-75 rounded-md bg-grey-50" />

    <div className="flex flex-col gap-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="flex items-center justify-between gap-4"
        >
          <Skeleton className="h-4 w-28 bg-grey-50" />
          <Skeleton className="h-4 w-20 bg-grey-50" />
        </div>
      ))}
    </div>

    <Skeleton className="h-12 w-full rounded-lg bg-grey-50" />
  </div>
);

const BusinessVsPersonalCard = ({
  state = "default",
}: BusinessVsPersonalCardProps) => {
  return (
    <div
      aria-busy={state === "loading"}
      className="flex w-full flex-col gap-3.75 rounded-lg border border-[#e7e7e7e7] bg-white p-5"
    >
      {/* Panel Header */}
      <div className="flex flex-col gap-0.5">
        <p className="body-medium-semibold text-black">Business vs personal</p>
        <p className="body-xsmall-regular text-grey-300">
          Where this month&apos;s profit went
        </p>
      </div>

      {state === "loading" ? (
        <BusinessVsPersonalSkeleton />
      ) : state === "empty" ? (
        <BusinessDetailEmptyState
          icon={WalletCards}
          title="No profit split yet"
          description="Once this month's profit and owner withdrawals are recorded, the split will appear here."
        />
      ) : state === "error" ? (
        <BusinessDetailErrorState description="We couldn't load this month's profit split." />
      ) : (
        <>
          {/* Profit Split Bar */}
          <div className="relative h-3 w-full max-w-75 overflow-hidden rounded-md bg-blue-200">
            <div className="absolute inset-0 h-full w-[80%] bg-blue-500" />
          </div>

          {/* Breakdown */}
          <div className="flex flex-col gap-3">
            <div className="flex w-full items-center justify-between">
              <div className="flex items-center gap-2">
                <p className="body-small-regular text-grey-400">
                  Business profit
                </p>
              </div>
              <p className="body-small-semibold text-black">₦450,000</p>
            </div>

            <div className="flex w-full items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-blue-500" />
                <p className="body-small-regular text-grey-400">
                  Personal withdrawals
                </p>
              </div>
              <p className="body-small-semibold text-black">₦380,000</p>
            </div>

            <div className="flex w-full items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-blue-200" />
                <p className="body-small-regular text-grey-400">
                  Retained in business
                </p>
              </div>
              <p className="body-small-semibold text-black">₦70,000</p>
            </div>
          </div>

          {/* Note */}
          <div className="rounded-lg bg-[#f9f9f9] p-3">
            <p className="body-xsmall-regular text-grey-400">
              Owner withdrawals are cash outflows, not business operating
              expenses.
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default BusinessVsPersonalCard;
