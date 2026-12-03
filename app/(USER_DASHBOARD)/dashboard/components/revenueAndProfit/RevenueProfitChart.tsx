"use client";

import { useId } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCompactNumber, formatNaira } from "@/lib/formatters";
import RevenueProfitEmptyState from "./RevenueProfitEmptyState";
import type {
  RevenuePoint,
  RevenueProfitState,
} from "./revenueProfit.types";

interface RevenueProfitChartProps {
  data: RevenuePoint[];
  state?: RevenueProfitState;
}

function ChartTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { dataKey?: string | number; value?: number }[];
}) {
  if (!active || !payload?.length) return null;

  const get = (key: string) =>
    payload.find((p) => p.dataKey === key)?.value ?? 0;

  const rows = [
    { color: "bg-blue-500", value: get("profit") },
    { color: "bg-blue-200", value: get("revenue") },
  ];

  return (
    <div className="rounded-xl bg-blue-50 px-3 py-2.5 shadow-[0_4px_20px_0_rgba(46,45,116,0.08)] ring-1 ring-blue-100">
      {rows.map((row) => (
        <div
          key={row.color}
          className="flex items-center gap-2 py-0.5 text-sm text-grey-500"
        >
          <span className={`size-2.5 rounded-full ${row.color}`} />
          <span className="font-medium text-black">
            {formatNaira(row.value, { decimals: 2 })}
          </span>
        </div>
      ))}
    </div>
  );
}

const FALLBACK_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const buildZeroData = (data: RevenuePoint[]): RevenuePoint[] => {
  const months =
    data.length > 0 ? data.map((point) => point.month) : FALLBACK_MONTHS;

  return months.map((month) => ({ month, revenue: 0, profit: 0 }));
};

const ChartSkeleton = () => (
  <div
    role="status"
    aria-busy="true"
    aria-label="Loading revenue and profit chart"
    className="flex h-72 w-full flex-col justify-end gap-3 rounded-xl border border-grey-50 bg-white p-4"
  >
    <div className="flex flex-1 items-end gap-2">
      {[45, 55, 40, 68, 52, 60, 48, 72, 58, 80, 65, 74].map(
        (height, index) => (
          <Skeleton
            key={index}
            className="flex-1 rounded-t-md bg-grey-50"
            style={{ height: `${height}%` }}
          />
        ),
      )}
    </div>

    <div className="flex items-center justify-between gap-2">
      {Array.from({ length: 12 }).map((_, index) => (
        <Skeleton key={index} className="h-2 w-4 bg-grey-50" />
      ))}
    </div>
  </div>
);

const ChartErrorState = () => (
  <div
    role="alert"
    className="flex flex-col items-center gap-2 rounded-xl bg-white/90 px-6 py-4 text-center shadow-[0_8px_30px_rgba(34,26,118,0.08)] ring-1 ring-error-100 backdrop-blur-[1px]"
  >
    <p className="text-2xl leading-none font-semibold text-error-500">--</p>
    <p className="body-xsmall-regular max-w-80 text-grey-400">
      We couldn&apos;t load revenue and profit data.
    </p>
  </div>
);

export function RevenueProfitChart({
  data,
  state = "default",
}: RevenueProfitChartProps) {
  // useId returns colons, which break url(#...) references.
  const uid = useId().replace(/:/g, "");

  if (state === "loading") return <ChartSkeleton />;

  const isPlaceholderState =
    state === "empty" || state === "error" || data.length === 0;
  const chartData = isPlaceholderState ? buildZeroData(data) : data;

  const revId = `rev-${uid}`;
  const profitId = `profit-${uid}`;

  return (
    <div className="relative h-72">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={chartData}
          margin={{ top: 8, right: 0, left: 0, bottom: 0 }}
        >
          <defs>
            {/* Lavender wash under Revenue */}
            <linearGradient id={revId} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor="var(--color-blue-200)"
                stopOpacity={0.3}
              />
              <stop
                offset="100%"
                stopColor="var(--color-blue-200)"
                stopOpacity={0}
              />
            </linearGradient>
            {/* Warm wash under Net Profit, drawn on top so it also tints
                  the gaps where profit sits above revenue */}
            <linearGradient id={profitId} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor="var(--color-yellow-300)"
                stopOpacity={0.3}
              />
              <stop
                offset="100%"
                stopColor="var(--color-error-100)"
                stopOpacity={0}
              />
            </linearGradient>
          </defs>

          <CartesianGrid
            vertical={false}
            stroke="var(--color-grey-50)"
            strokeOpacity={0.6}
          />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tickMargin={12}
            interval={0}
            tick={{ fill: "var(--color-grey-300)", fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            width={40}
            domain={[0, 5_000_000]}
            ticks={[0, 1_000_000, 2_000_000, 3_000_000, 4_000_000, 5_000_000]}
            tickFormatter={formatCompactNumber}
            tick={{ fill: "var(--color-grey-300)", fontSize: 12 }}
          />

          {!isPlaceholderState && (
            <Tooltip
              content={<ChartTooltip />}
              cursor={{
                stroke: "var(--color-grey-200)",
                strokeDasharray: "4 4",
              }}
            />
          )}

          <Area
            type="monotone"
            dataKey="revenue"
            stroke="var(--color-blue-200)"
            strokeWidth={2}
            fill={`url(#${revId})`}
            dot={false}
            activeDot={false}
          />
          <Area
            type="monotone"
            dataKey="profit"
            stroke="var(--color-blue-500)"
            strokeWidth={2}
            fill={`url(#${profitId})`}
            dot={false}
            activeDot={
              isPlaceholderState
                ? false
                : {
                    r: 5,
                    fill: "var(--color-blue-500)",
                    stroke: "#fff",
                    strokeWidth: 2,
                  }
            }
          />
        </AreaChart>
      </ResponsiveContainer>

      {isPlaceholderState && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6">
          {state === "error" ? (
            <ChartErrorState />
          ) : (
            <RevenueProfitEmptyState />
          )}
        </div>
      )}
    </div>
  );
}

export default RevenueProfitChart;
