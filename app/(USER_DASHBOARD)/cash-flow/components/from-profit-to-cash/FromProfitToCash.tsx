import { Scale } from "lucide-react";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import type { DataState } from "@/app/components/ui/states";
import { Skeleton } from "@/components/ui/skeleton";

type FromProfitToCashProps = {
  state?: DataState;
};

const FromProfitToCash = ({ state = "default" }: FromProfitToCashProps) => {
  return (
    <div
      aria-busy={state === "loading"}
      className="p-6 bg-[#f9f9f9] border border-grey-50 rounded-xl flex flex-col gap-5 w-full lg:col-span-2"
    >
      <p className="body-large-medium text-black">From profit to cash</p>

      {state === "loading" ? (
        <div aria-hidden className="flex flex-col w-full gap-6">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center justify-between w-full"
            >
              <Skeleton className="h-4 w-32 bg-white" />
              <Skeleton className="h-4 w-20 bg-white" />
            </div>
          ))}
        </div>
      ) : state === "empty" ? (
        <EmptyState
          icon={Scale}
          title="No cash bridge yet"
          description="Profit, unpaid sales, and spending will be reconciled here."
        />
      ) : state === "error" ? (
        <ErrorState description="We couldn't load your profit-to-cash bridge." />
      ) : (
        <div className="flex flex-col w-full gap-6">
          <div className="flex items-center justify-between w-full ">
            <p className="text-grey-300 body-medium-regular">
              Estimated net profit
            </p>

            <p className="text-error-500 body-large-medium">−₦419,200</p>
          </div>
          <div className="flex items-center justify-between w-full ">
            <p className="text-grey-300 body-medium-regular">
              Sales not yet paid
            </p>

            <p className="text-error-500 body-large-medium">−₦419,200</p>
          </div>
          <div className="flex items-center justify-between w-full ">
            <p className="text-grey-300 body-medium-regular">
              Personal expenses
            </p>

            <p className="text-error-500 body-large-medium">−₦419,200</p>
          </div>
          <div className="flex items-center justify-between w-full ">
            <p className="text-grey-300 body-medium-regular">
              Owner withdrawals
            </p>

            <p className="text-error-500 body-large-medium">−₦419,200</p>
          </div>
          <div className="flex items-center justify-between w-full ">
            <p className="text-grey-900 body-medium-semibold">
              Net cash movement
            </p>

            <p className="text-error-500 body-large-medium">−₦419,200</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default FromProfitToCash;
