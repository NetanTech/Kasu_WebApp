import React from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import {
  formatCompactNumber,
  formatNaira,
  formatNumber,
  formatPercent,
} from "@/lib/formatters";
import StatValueTooltip from "./StatValueTooltip";
import type { DataState } from "./states";

export type StatValueFormat = {
  kind: "currency" | "number" | "compactNumber" | "percent";
  /** Currency only: ₦4.8M instead of ₦4,820,000. */
  compact?: boolean;
  decimals?: number;
  prefix?: string;
  suffix?: string;
};

export type StatCardState = DataState;

const CARD_CLASS =
  "flex min-h-35 w-full flex-col gap-4 rounded-xl border border-grey-50 bg-white p-4 sm:gap-6 sm:p-6";

/** Applies a formatter to numeric stat values; leaves rich content untouched. */
export function formatStatValue(
  value: React.ReactNode,
  format?: StatValueFormat,
): React.ReactNode {
  if (typeof value !== "number" || !format) return value;

  let formatted: string;
  switch (format.kind) {
    case "currency":
      formatted = formatNaira(value, {
        compact: format.compact,
        decimals: format.decimals,
      });
      break;
    case "number":
      formatted = formatNumber(value, { decimals: format.decimals });
      break;
    case "compactNumber":
      formatted = formatCompactNumber(value);
      break;
    case "percent":
      formatted = formatPercent(value, { decimals: format.decimals });
      break;
  }

  return `${format.prefix ?? ""}${formatted}${format.suffix ?? ""}`;
}

function formatStatValueExact(value: number, format: StatValueFormat): string {
  let formatted: string;
  switch (format.kind) {
    case "currency":
      formatted = formatNaira(value, { compact: false, decimals: 2 });
      break;
    case "number":
    case "compactNumber":
      formatted = formatNumber(value, { decimals: 2 });
      break;
    case "percent":
      formatted = formatPercent(value, { decimals: 2 });
      break;
  }

  return `${format.prefix ?? ""}${formatted}${format.suffix ?? ""}`;
}

const LowConfidenceBadge = () => (
  <div className="py-0.5 px-2 rounded-full bg-grey-50">
    <p className="font-semibold text-[11px] leading-3.25 tracking-[0.06px] text-grey-300">
      Low conf.
    </p>
  </div>
);

const EmptyBottom = () => (
  <>
    <p className="text-[11px] leading-4 font-medium text-black sm:text-[12px]">
      0%
    </p>
    <p className="text-[11px] leading-4 text-grey-400 sm:body-xsmall-regular">
      vs last month
    </p>
  </>
);

const StatCardSkeleton = ({
  className,
  title,
}: {
  className?: string;
  title: string;
}) => (
  <div
    role="status"
    aria-busy="true"
    aria-label={`Loading ${title}`}
    className={cn(CARD_CLASS, className)}
  >
    <div className="flex flex-col gap-3 sm:gap-4">
      <div className="flex items-center justify-between gap-2 sm:gap-3">
        <Skeleton className="h-3 w-24 bg-grey-50" />
        <Skeleton className="h-5 w-16 rounded-full bg-grey-50" />
      </div>
      <Skeleton className="h-7 w-32 bg-grey-50" />
    </div>

    <div className="flex items-center gap-1.5">
      <Skeleton className="h-4 w-4 rounded-full bg-grey-50" />
      <Skeleton className="h-4 w-24 bg-grey-50" />
    </div>
  </div>
);

type StatCardProps = {
  value: React.ReactNode | number;
  valueFormat?: StatValueFormat;
  title: string;
  badge?: React.ReactNode;
  bottom: React.ReactNode;
  state?: StatCardState;
  className?: string;
};

const StatCard = ({
  value,
  valueFormat,
  title,
  badge,
  bottom,
  state = "default",
  className,
}: StatCardProps) => {
  if (state === "loading") {
    return <StatCardSkeleton className={className} title={title} />;
  }

  const isFallback = state === "empty" || state === "error";
  const formattedValue = formatStatValue(value, valueFormat);
  const exactValue =
    !isFallback &&
    typeof value === "number" &&
    valueFormat &&
    (valueFormat.compact || valueFormat.kind === "compactNumber")
      ? formatStatValueExact(value, valueFormat)
      : undefined;

  return (
    <div className={cn(CARD_CLASS, className)}>
      <div className="flex flex-col gap-3 sm:gap-4">
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          <p className="min-w-0 font-semibold text-[11px] leading-3.25 tracking-[0.06px] uppercase text-grey-400">
            {title}
          </p>

          {isFallback ? (
            <div className="shrink-0">
              <LowConfidenceBadge />
            </div>
          ) : badge ? (
            <div className="shrink-0">{badge}</div>
          ) : null}
        </div>

        <h3 className=" hidden lg:block font-semibold wrap-break-word">
          {isFallback ? (
            state === "error" ? (
              <span className="text-error-500">--</span>
            ) : (
              formatNaira(0)
            )
          ) : exactValue && exactValue !== formattedValue ? (
            <StatValueTooltip exactValue={exactValue}>
              {formattedValue}
            </StatValueTooltip>
          ) : (
            formattedValue
          )}
        </h3>

        <h3 className="lg:hidden font-semibold wrap-break-word">
          {isFallback ? (
            state === "error" ? (
              <span className="text-error-500">--</span>
            ) : (
              formatNaira(0)
            )
          ) : exactValue && exactValue !== formattedValue ? (
            
              exactValue
            
          ) : (
            formattedValue
          )}
        </h3>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {isFallback ? <EmptyBottom /> : bottom}
      </div>
    </div>
  );
};

export default StatCard;
