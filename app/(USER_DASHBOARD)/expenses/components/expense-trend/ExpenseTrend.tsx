"use client";

import { ChartNoAxesColumn } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import type { DataState } from "@/app/components/ui/states";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCompactNumber, formatNaira } from "@/lib/formatters";

export type ExpenseTrendFilter = "week" | "month" | "year";

const filters: ExpenseTrendFilter[] = ["week", "month", "year"];

export type ExpenseTrendItem = {
  label: string;
  business: number;
  personal: number;
};

type ExpenseTrendProps = {
  state?: DataState;
  /** Live series from the API. */
  items?: ExpenseTrendItem[];
  filter?: ExpenseTrendFilter;
  onFilterChange?: (filter: ExpenseTrendFilter) => void;
};

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { dataKey?: string | number; value?: number }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  const get = (key: string) => payload.find((p) => p.dataKey === key)?.value ?? 0;

  return (
    <div className="rounded-xl bg-white px-3 py-2.5 shadow-lg ring-1 ring-grey-50">
      <p className="pb-1 text-sm text-grey-300">{label}</p>
      <p className="flex items-center gap-2 py-0.5 text-sm text-grey-400">
        <span className="size-2.5 rounded-full bg-blue-500" />
        Business {formatNaira(get("business"))}
      </p>
      <p className="flex items-center gap-2 py-0.5 text-sm text-grey-400">
        <span className="size-2.5 rounded-full bg-blue-200" />
        Personal &amp; withdrawals {formatNaira(get("personal"))}
      </p>
    </div>
  );
}

const ExpenseTrend = ({
  state = "default",
  items,
  filter = "month",
  onFilterChange,
}: ExpenseTrendProps) => (
  <div
    aria-busy={state === "loading"}
    className="p-6 bg-white border border-grey-50 rounded-xl flex flex-col gap-5 w-full"
  >
    <div className="flex flex-col md:flex-row items-start md:items-center w-full justify-between gap-4">
      <div className="flex flex-col ">
        <p className="body-large-medium text-black">Expense trend</p>
        <p className="text-[12px] text-grey-400 leading-4">
          Business and personal spending over time
        </p>
      </div>

      {/* Tab */}
      <div className="flex w-full items-center justify-between rounded-xl bg-[#f9f9f9] md:w-fit md:shrink-0">
        {filters.map((f) => (
          <button
            type="button"
            aria-pressed={filter === f}
            className={`rounded-lg w-full md:w-fit px-4 capitalize py-1.5 ${filter === f ? "text-white bg-blue-500 body-small-medium shadow-[0px_1px_2px_0px_#0000000D]" : "text-grey-400 body-xsmall-medium"}`}
            onClick={() => onFilterChange?.(f)}
            key={f}
          >
            {f}
          </button>
        ))}
      </div>
    </div>

    {state === "loading" ? (
      <Skeleton className="h-52 w-full rounded-xl bg-grey-50" />
    ) : state === "empty" ? (
      <EmptyState
        icon={ChartNoAxesColumn}
        title="No expense trend yet"
        description="Once expenses are recorded, your spending progression will appear here."
      />
    ) : state === "error" ? (
      <ErrorState description="We couldn't load your expense trend." />
    ) : items ? (
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={items} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--color-grey-50)" strokeOpacity={0.6} />
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tickMargin={12}
              interval="preserveStartEnd"
              minTickGap={16}
              tick={{ fill: "var(--color-grey-300)", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              width={48}
              tickFormatter={formatCompactNumber}
              tick={{ fill: "var(--color-grey-300)", fontSize: 12 }}
            />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: "var(--color-grey-50)" }} />
            <Bar dataKey="business" stackId="spend" fill="var(--color-blue-500)" radius={[0, 0, 0, 0]} />
            <Bar dataKey="personal" stackId="spend" fill="var(--color-blue-200)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    ) : null}
  </div>
);

export default ExpenseTrend;
