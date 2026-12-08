import { ChartNoAxesColumn } from "lucide-react";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import type { DataState } from "@/app/components/ui/states";
import { Skeleton } from "@/components/ui/skeleton";

type CashInAndOutProps = {
  state?: DataState;
};

const CashInAndOut = ({ state = "default" }: CashInAndOutProps) => {
  return (
    <div
      aria-busy={state === "loading"}
      className="p-6 bg-white border border-grey-50 rounded-xl flex flex-col gap-5 w-full lg:col-span-3"
    >
      <div className="flex flex-col ">
        <p className="body-large-medium text-black">Cash in and out</p>
      </div>

      {state === "loading" ? (
        <Skeleton className="h-64 w-full rounded-xl bg-grey-50" />
      ) : state === "empty" ? (
        <EmptyState
          icon={ChartNoAxesColumn}
          title="No cash movement yet"
          description="Cash received and spent will be charted here once transactions are recorded."
        />
      ) : state === "error" ? (
        <ErrorState description="We couldn't load your cash movement." />
      ) : (
        <>
          {/* TODO: Chart */}

          <div className="p-4 bg-[#f9f9f9] rounded-lg">
            <p className="body-xsmall-regular text-grey-400">
              Bars: cash received. Line: cash spent.
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default CashInAndOut;
