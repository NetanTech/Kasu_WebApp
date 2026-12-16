import { ArrowDown, ArrowUp } from "lucide-react";
import type { ReactNode } from "react";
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

const lowConfidenceBadge = (
  <div className="py-0.5 px-2 rounded-full bg-grey-50">
    <p className="font-semibold text-[11px] leading-3.25 tracking-[0.06px] text-grey-300">
      Low conf.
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
      {formatPercent(Math.abs(percentage))}
    </p>
    <p className="text-[11px] leading-4 text-grey-400 sm:body-xsmall-regular">
      vs last period
    </p>
  </>
);

function confidenceBadge(level: string | undefined): ReactNode {
  const normalized = (level ?? "").toLowerCase();
  if (normalized === "high") return highConfidenceBadge;
  if (normalized === "medium" || normalized === "med") return mediumConfidenceBadge;
  if (normalized === "low") return lowConfidenceBadge;
  return mediumConfidenceBadge;
}

function trendBottom(changePct: number | null): ReactNode {
  if (changePct == null) {
    return (
      <p className="text-[11px] leading-4 text-grey-400 sm:body-xsmall-regular">
        No prior period yet
      </p>
    );
  }
  return (
    <Trend direction={changePct >= 0 ? "up" : "down"} percentage={changePct} />
  );
}

export type DashboardStatValues = {
  revenue: number;
  grossProfit: number;
  expenses: number;
  netProfit: number;
  cashBalance: number;
  grossMarginPct: number | null;
  revenueChangePct: number | null;
  expensesChangePct: number | null;
  netProfitChangePct: number | null;
  confidenceLevel?: string;
};

type DashboardStatsProps = {
  state?: StatCardState;
  values?: DashboardStatValues | null;
};

const DashboardStats = ({ state = "default", values }: DashboardStatsProps) => {
  const badge = confidenceBadge(values?.confidenceLevel);
  const revenue = values?.revenue ?? 0;
  const grossProfit = values?.grossProfit ?? 0;
  const netProfit = values?.netProfit ?? 0;
  const cashBalance = values?.cashBalance ?? 0;

  const items: StatCardItem[] = [
    {
      title: "Revenue",
      value: revenue,
      valueFormat: { kind: "currency", compact: true },
      badge,
      bottom: trendBottom(values?.revenueChangePct ?? null),
    },
    {
      title: "Gross Profit",
      value: grossProfit,
      valueFormat: { kind: "currency", compact: true },
      badge,
      bottom: (
        <>
          <p className="text-[11px] leading-4 font-medium text-black sm:pr-2.25 sm:text-[12px]">
            Margin {formatMargin(grossProfit, revenue)}
          </p>
          {values?.grossMarginPct != null ? (
            <>
              <p className="hidden text-[12px] font-semibold text-grey-400 sm:block">
                •
              </p>
              <p className="text-[11px] leading-4 text-grey-400 sm:body-xsmall-regular">
                Reported {formatPercent(values.grossMarginPct, { decimals: 1 })}
              </p>
            </>
          ) : null}
        </>
      ),
    },
    {
      title: "Est. net profit",
      value: netProfit,
      valueFormat: { kind: "currency", compact: true },
      badge,
      bottom: trendBottom(values?.netProfitChangePct ?? null),
    },
    {
      title: "Cash balance",
      value: Math.abs(cashBalance),
      valueFormat: {
        kind: "currency",
        compact: true,
        ...(cashBalance < 0 ? { prefix: "−" as const } : {}),
      },
      badge,
      bottom: (
        <p className="text-[11px] leading-4 text-grey-400 sm:body-xsmall-regular">
          Opening cash + ledger moves
        </p>
      ),
    },
  ];

  return <StatCards items={items} columns={4} state={state} />;
};

export default DashboardStats;
