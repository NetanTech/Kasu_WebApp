import { FileClock } from "lucide-react";
import Button from "@/app/components/ui/Button";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import type { DataState } from "@/app/components/ui/states";
import type { ImportBatch } from "@/app/lib/api/imports";
import { Skeleton } from "@/components/ui/skeleton";

type ImportHistoryCardProps = {
  state?: DataState;
  items?: ImportBatch[];
  onOpen?: (importId: string) => void;
};

function formatWhen(iso: string): string {
  const dt = new Date(iso);
  return dt.toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function statusLabel(status: ImportBatch["status"]): string {
  if (status === "committed") return "Committed";
  if (status === "failed") return "Failed";
  return "Needs review";
}

const ImportHistoryCard = ({
  state = "default",
  items,
  onOpen,
}: ImportHistoryCardProps) => (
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
      ) : state === "error" ? (
        <ErrorState description="We couldn't load your import history." />
      ) : items && items.length > 0 ? (
        <ul className="flex w-full flex-col gap-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-grey-50 px-3 py-2"
            >
              <div className="min-w-0">
                <p className="truncate body-small-medium text-black">{item.filename}</p>
                <p className="body-xsmall-regular text-grey-300">
                  {statusLabel(item.status)} · {formatWhen(item.created_at)}
                  {item.stats?.total_rows != null ? ` · ${String(item.stats.total_rows)} rows` : ""}
                </p>
              </div>
              {onOpen ? (
                <Button size="sm" variant="secondary" onClick={() => onOpen(item.id)}>
                  {item.status === "needs_review" ? "Review" : "View"}
                </Button>
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={FileClock}
          title="No imports yet"
          description="Upload a file to get started. Your import runs will be listed here."
        />
      )}
    </div>
  </section>
);

export default ImportHistoryCard;
