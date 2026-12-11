import { ShieldCheck } from "lucide-react";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import type { DataState } from "@/app/components/ui/states";
import { Skeleton } from "@/components/ui/skeleton";

type DataQualityCardProps = {
  state?: DataState;
};

const DataQualityCard = ({ state = "default" }: DataQualityCardProps) => (
  <section
    aria-busy={state === "loading"}
    className="flex min-h-[345px] w-full flex-col gap-2.5 rounded-xl border border-grey-50 bg-white p-6"
  >
    <div className="flex w-full flex-col gap-6">
      <h6 className="heading-5 text-black">Data quality</h6>

      {state === "loading" ? (
        <div aria-hidden className="flex w-full flex-col gap-6">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center justify-between gap-3"
            >
              <Skeleton className="h-4 w-32 bg-grey-50" />
              <Skeleton className="h-4 w-12 bg-grey-50" />
            </div>
          ))}
        </div>
      ) : state === "error" ? (
        <ErrorState description="We couldn't load your data quality checks." />
      ) : (
        <EmptyState
          icon={ShieldCheck}
          title="Nothing to review"
          description="Record quality checks will appear once data is imported."
        />
      )}
    </div>
  </section>
);

export default DataQualityCard;
