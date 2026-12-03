import { ArrowDown, ArrowUp } from "lucide-react";
import type { StatCardState } from "@/app/components/ui/StatCard";
import StatCards, { type StatCardItem } from "@/app/components/ui/StatCards";
import { formatMargin, formatPercent } from "@/lib/formatters";

const highConfidenceBadge = (
  <div className="py-0.5 px-2 rounded-full bg-[#0F973D1C]">
    <p className="font-semibold text-[11px] leading-3.25 tracking-[0.06px] text-green-600">
      High conf.
    </p>
  </div>
);

const mediumConfidenceBadge = (
  <div className="py-0.5 px-2 rounded-full bg-grey-50">
    <p className="font-semibold text-[11px] leading-3.25 tracking-[0.06px] text-grey-300">
      Med conf.
    </p>
  </div>
);

const Trend = ({
  direction,
  percentage,
}: {
  direction: "up" | "down";
  percentage: number;
}) => (
  <>
    {direction === "up" ? (
      <ArrowUp size={14} strokeWidth={2} className="text-green-600" aria-hidden />
    ) : (
      <ArrowDown size={14} strokeWidth={2} className="text-error-500" aria-hidden />
    )}
    <p className="text-[11px] leading-4 font-medium text-black sm:text-[12px]">
      {formatPercent(percentage)}
    </p>
    <p className="text-[11px] leading-4 text-grey-400 sm:body-xsmall-regular">vs last month</p>
  </>
);

const stats: StatCardItem[] = [
  {
    title: "Revenue",
    value: 4_820_000,
    valueFormat: { kind: "currency", compact: true },
    badge: highConfidenceBadge,
    bottom: <Trend direction="up" percentage={12} />,
  },
  {
    title: "Gross Profit",
    value: 1_350_000,
    valueFormat: { kind: "currency", compact: true },
    badge: highConfidenceBadge,
    bottom: (
      <>
        <p className="text-[11px] leading-4 font-medium text-black sm:pr-2.25 sm:text-[12px]">
          Margin {formatMargin(1_350_000, 4_820_000)}
        </p>
        <p className="hidden text-[12px] font-semibold text-grey-400 sm:block">•</p>
        <p className="text-[11px] leading-4 text-grey-400 sm:body-xsmall-regular">
          Target {formatPercent(30)}
        </p>
      </>
    ),
  },
  {
    title: "Expenses",
    value: 900_000,
    valueFormat: { kind: "currency", compact: true },
    badge: highConfidenceBadge,
    bottom: <Trend direction="up" percentage={9} />,
  },
  {
    title: "Est. net profit",
    value: 450_000,
    valueFormat: { kind: "currency", compact: true },
    badge: mediumConfidenceBadge,
    bottom: <Trend direction="down" percentage={14} />,
  },
];

type DashboardStatsProps = {
  state?: StatCardState;
};

const DashboardStats = ({ state = "default" }: DashboardStatsProps) => {
  return <StatCards items={stats} columns={4} state={state} />;
};

export default DashboardStats;
