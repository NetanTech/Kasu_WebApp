import { FileClock } from "lucide-react";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import type { DataState } from "@/app/components/ui/states";
import { Skeleton } from "@/components/ui/skeleton";

type ImportHistoryCardProps = {
  state?: DataState;
};

const ImportHistoryCard = ({ state = "default" }: ImportHistoryCardProps) => (
  <section
    aria-busy={state === "loading"}
    className="flex min-h-[345px] w-full flex-col gap-2.5 rounded-xl border border-grey-50 bg-white p-6"
  >
    <div className="flex w-full flex-col gap-6">
      <h6 className="heading-5 text-black">Import history</h6>

      {state === "loading" ? (
        <div aria-hidden className="flex w-full flex-col gap-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-12 w-full rounded-lg bg-grey-50" />
          ))}
        </div>
      ) : state === "empty" ? (
        <EmptyState
          icon={FileClock}
          title="No imports yet"
          description="Upload a file to get started. Your import runs will be listed here."
        />
      ) : state === "error" ? (
        <ErrorState description="We couldn't load your import history." />
      ) : (
        <p className="body-medium-regular tracking-[-0.32px] text-grey-300">
          No imports yet. Upload a file to get started.
        </p>
      )}
    </div>
  </section>
);

export default ImportHistoryCard;
