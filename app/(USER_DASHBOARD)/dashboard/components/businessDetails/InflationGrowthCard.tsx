import { TrendingUp } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import StatusChip from "@/app/components/ui/StatusChip";
import type { InflationBlock } from "@/app/lib/api/dashboard";
import { pctNumber } from "@/app/lib/api/dashboard";
import { formatPercent } from "@/lib/formatters";
import BusinessDetailEmptyState from "./BusinessDetailEmptyState";
import BusinessDetailErrorState from "./BusinessDetailErrorState";
import type { BusinessDetailState } from "./businessDetails.types";

type InflationGrowthCardProps = {
  state?: BusinessDetailState;
  data?: InflationBlock | null;
};

function barWidth(value: number, scale: number): string {
  if (scale <= 0) return "0%";
  return `${Math.min(100, Math.round((Math.abs(value) / scale) * 100))}%`;
}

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
  data,
}: InflationGrowthCardProps) => {
  const nominal = pctNumber(data?.nominal_revenue_growth_pct);
  const cpi = pctNumber(data?.inflation_pct);
  const real = pctNumber(data?.real_revenue_growth_pct);
  const inputPct = pctNumber(data?.input_costs?.input_inflation_pct);
  const cpiAvailable = data?.available === true;
  const scale = Math.max(
    Math.abs(nominal ?? 0),
    Math.abs(cpi ?? 0),
    Math.abs(inputPct ?? 0),
    1,
  );

  const showEmpty =
    state === "empty" ||
    (state === "default" && !cpiAvailable && data?.input_costs?.available !== true);

  return (
    <div
      aria-busy={state === "loading"}
      className="flex w-full flex-col gap-3.75 rounded-lg border border-[#e7e7e7e7] bg-white p-5"
    >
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
        ) : state === "default" && cpiAvailable && real != null ? (
          <StatusChip type={real >= 0 ? "successful" : "pending"}>
            {real >= 0 ? "Real growth" : "Real decline"}
          </StatusChip>
        ) : null}
      </div>

      {state === "loading" ? (
        <InflationGrowthSkeleton />
      ) : state === "error" ? (
        <BusinessDetailErrorState description="We couldn't load growth after inflation." />
      ) : showEmpty ? (
        <BusinessDetailEmptyState
          icon={TrendingUp}
          title="No inflation comparison yet"
          description={
            data?.reason ||
            data?.input_costs?.reason ||
            "Once revenue and cost data is available, real growth after inflation will appear here."
          }
        />
      ) : (
        <>
          <div className="flex flex-col gap-1 rounded-lg bg-blue-50 px-4 py-3">
            <p className="body-xsmall-medium text-grey-400">
              Real revenue growth
            </p>
            <h5 className="font-semibold text-blue-500">
              {real == null
                ? cpiAvailable
                  ? "—"
                  : "CPI not loaded"
                : `${real >= 0 ? "+" : ""}${formatPercent(real, { decimals: 1 })}`}
            </h5>
          </div>

          {nominal != null ? (
            <div className="flex flex-col gap-1.5">
              <div className="flex w-full items-center justify-between">
                <p className="body-xsmall-regular text-grey-400">
                  Revenue growth
                </p>
                <p className="body-xsmall-semibold text-black">
                  {formatPercent(nominal, { decimals: 1 })}
                </p>
              </div>
              <div className="relative h-3 w-full overflow-hidden rounded-md bg-blue-200">
                <div
                  className="absolute inset-0 h-full bg-blue-500"
                  style={{ width: barWidth(nominal, scale) }}
                />
              </div>
            </div>
          ) : null}

          {cpi != null ? (
            <div className="flex flex-col gap-1.5">
              <div className="flex w-full items-center justify-between">
                <p className="body-xsmall-regular text-grey-400">
                  {data?.series_label ?? "General inflation"}
                </p>
                <p className="body-xsmall-semibold text-black">
                  {formatPercent(cpi, { decimals: 1 })}
                </p>
              </div>
              <div className="relative h-3 w-full overflow-hidden rounded-md bg-grey-50">
                <div
                  className="absolute inset-0 h-full bg-grey-200"
                  style={{ width: barWidth(cpi, scale) }}
                />
              </div>
            </div>
          ) : null}

          {data?.input_costs?.available && inputPct != null ? (
            <div className="rounded-lg bg-yellow-50 p-3">
              <p className="body-xsmall-regular text-grey-400">
                Your input costs rose {formatPercent(inputPct, { decimals: 1 })}
                {cpi != null
                  ? inputPct > cpi
                    ? ", above general inflation."
                    : ", at or below general inflation."
                  : "."}
              </p>
            </div>
          ) : data?.input_costs && !data.input_costs.available ? (
            <div className="rounded-lg bg-[#f9f9f9] p-3">
              <p className="body-xsmall-regular text-grey-400">
                {data.input_costs.reason}
              </p>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
};

export default InflationGrowthCard;
