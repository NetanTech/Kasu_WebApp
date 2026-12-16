import Link from "next/link";
import { Gauge } from "lucide-react";
import { ArrowRight3 } from "@/app/components/svgs/svg";
import { Skeleton } from "@/components/ui/skeleton";
import StatusChip from "@/app/components/ui/StatusChip";
import type { DashboardPayload } from "@/app/lib/api/dashboard";
import BusinessDetailEmptyState from "./BusinessDetailEmptyState";
import BusinessDetailErrorState from "./BusinessDetailErrorState";
import type { BusinessDetailState } from "./businessDetails.types";
import ScoreGauge from "./ScoreGuage";

type HealthData = DashboardPayload["health"];

type BusinessHealthScoreProps = {
  state?: BusinessDetailState;
  data?: HealthData | null;
};

const LABELS: Record<string, string> = {
  revenue: "Revenue",
  cash_flow: "Cash flow",
  profitability: "Profit",
  inventory: "Inventory",
  receivables: "Receivables",
  expenses: "Expenses",
  inflation_resilience: "Inflation",
};

function strengthLabel(score: number | null): { text: string; className: string } {
  if (score == null) return { text: "—", className: "text-grey-300" };
  if (score >= 70) return { text: "Strong", className: "text-green-600" };
  if (score >= 40) return { text: "Fair", className: "text-yellow-700" };
  return { text: "Weak", className: "text-error-500" };
}

function chipFor(score: number | null): { type: "successful" | "pending"; label: string } {
  if (score == null) return { type: "pending", label: "Building" };
  if (score >= 70) return { type: "successful", label: "Healthy" };
  if (score >= 40) return { type: "pending", label: "Fair" };
  return { type: "pending", label: "Needs attention" };
}

const BusinessHealthSkeleton = () => (
  <div className="flex min-h-52 flex-1 flex-col gap-3.75">
    <div className="flex w-full items-center justify-center py-1">
      <Skeleton className="h-25 w-37.5 rounded-t-full bg-grey-50" />
    </div>
    <div className="flex w-full items-center gap-2">
      {Array.from({ length: 3 }).map((_, index) => (
        <Skeleton key={index} className="h-14 flex-1 rounded-lg bg-grey-50" />
      ))}
    </div>
    <Skeleton className="h-5 w-28 bg-grey-50" />
  </div>
);

const BusinessHealthScore = ({
  state = "default",
  data,
}: BusinessHealthScoreProps) => {
  const score = data?.score ?? null;
  const chip = chipFor(score);
  const dims = (data?.dimensions ?? [])
    .filter((d) => d.score != null)
    .slice(0, 3);

  return (
    <div
      aria-busy={state === "loading"}
      className="flex w-full flex-col gap-3.75 rounded-lg border border-[#e7e7e7e7] bg-white p-5"
    >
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
        ) : state === "default" && score != null ? (
          <StatusChip type={chip.type}>{chip.label}</StatusChip>
        ) : null}
      </div>

      {state === "loading" ? (
        <BusinessHealthSkeleton />
      ) : state === "error" ? (
        <BusinessDetailErrorState description="We couldn't load your business health score." />
      ) : state === "empty" || score == null ? (
        <BusinessDetailEmptyState
          icon={Gauge}
          title="No health score yet"
          description="Once enough sales and expense data is recorded, your business health score will appear here."
        />
      ) : (
        <>
          <div className="flex w-full items-center justify-center">
            <ScoreGauge value={score} sweep={180} />
          </div>

          <div className="flex w-full items-center gap-2">
            {dims.map((d) => {
              const label = strengthLabel(d.score);
              return (
                <div
                  key={d.key}
                  className="flex w-full flex-1 flex-col gap-2 rounded-lg bg-[#f9f9f9] px-3 py-2"
                >
                  <p className="body-xxsmall-regular text-grey-300">
                    {LABELS[d.key] ?? d.key.replaceAll("_", " ")}
                  </p>
                  <p className={`body-xsmall-semibold ${label.className}`}>
                    {label.text}
                  </p>
                </div>
              );
            })}
          </div>

          <Link
            href="/cash-flow"
            className="body-small-semibold flex items-center gap-1 text-blue-500"
          >
            View cash bridge
            <ArrowRight3 />
          </Link>
        </>
      )}
    </div>
  );
};

export default BusinessHealthScore;
