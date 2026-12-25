import { ShieldCheck } from "lucide-react";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import type { DataState } from "@/app/components/ui/states";
import type { DataQualityView } from "@/app/lib/api/imports";
import { Skeleton } from "@/components/ui/skeleton";

type DataQualityCardProps = {
  state?: DataState;
  quality?: DataQualityView | null;
};

function pct(value: string | null): string {
  return value == null ? "-" : `${value}%`;
}

const DataQualityCard = ({ state = "default", quality }: DataQualityCardProps) => {
  const unresolved = quality?.unresolved_records;
  const errors = quality?.critical_field_errors;
  const hasData =
    (unresolved?.transactions ?? 0) > 0 || (unresolved?.import_rows ?? 0) > 0;

  return (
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
        ) : quality && hasData ? (
          <div className="flex w-full flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <p className="body-small-regular text-grey-400">Records in the last 90 days</p>
              <p className="body-small-medium text-black">{unresolved?.transactions ?? 0}</p>
            </div>
            <div className="flex items-center justify-between gap-3">
              <p className="body-small-regular text-grey-400">Import rows that could not be read</p>
              <p className="body-small-medium text-black">
                {unresolved?.unresolved ?? 0} ({pct(unresolved?.unresolved_rate_pct ?? null)})
              </p>
            </div>
            <div className="flex items-center justify-between gap-3">
              <p className="body-small-regular text-grey-400">Waiting for confirmation</p>
              <p className="body-small-medium text-black">
                {unresolved?.provisional ?? 0} ({pct(unresolved?.provisional_rate_pct ?? null)})
              </p>
            </div>
            <div className="flex items-center justify-between gap-3">
              <p className="body-small-regular text-grey-400">Later corrected</p>
              <p className="body-small-medium text-black">
                {errors?.corrected ?? 0} ({pct(errors?.error_rate_pct ?? null)})
              </p>
            </div>
          </div>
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
};

export default DataQualityCard;
