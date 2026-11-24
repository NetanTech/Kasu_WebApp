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

export interface SalesPoint {
  month: string;
  sales: number;
}

interface SalesChartProps {
  data: SalesPoint[];
}

const naira = (v: number) => `₦${v.toLocaleString("en-NG")}`;
const compact = (v: number) => (v === 0 ? "0" : `${v / 1_000_000}M`);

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

  const rows = [{ color: "bg-[#5C59E8]", value: get("profit") }];

  return (
    <div className="rounded-xl bg-white px-3 py-2.5 shadow-lg ring-1 ring-grey-50">
      {rows.map((row) => (
        <div
          key={row.color}
          className="flex items-center gap-2 py-0.5 text-sm text-grey-400"
        >
          <span className={`size-2.5 rounded-full ${row.color}`} />
          {naira(row.value)}
        </div>
      ))}
    </div>
  );
}

const SalesTrendChart = ({ data }: SalesChartProps) => {
  // useId returns colons, which break url(#...) references.
  const uid = useId().replace(/:/g, "");
  const salesId = `rev-${uid}`;
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 8, right: 0, left: 0, bottom: 0 }}
        >
          <defs>
            {/* Lavender wash under Sales */}
            <linearGradient id={salesId} x1="0" y1="0" x2="0" y2="1">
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
            tickFormatter={compact}
            tick={{ fill: "var(--color-grey-300)", fontSize: 12 }}
          />
          <Tooltip
            content={<ChartTooltip />}
            cursor={{ stroke: "var(--color-grey-200)", strokeDasharray: "4 4" }}
          />

          <Area
            type="monotone"
            dataKey="revenue"
            stroke="var(--color-blue-200)"
            strokeWidth={2}
            fill={`url(#${salesId})`}
            dot={false}
            activeDot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesTrendChart;
