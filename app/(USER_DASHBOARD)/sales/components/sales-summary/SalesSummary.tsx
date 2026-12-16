import type { ReactNode } from "react";
import { ArrowRight, Bag } from "@/app/components/svgs/svg";
import { Cash2 } from "@/app/components/svgs/sidebar";
import StatCards, { type StatCardItem } from "@/app/components/ui/StatCards";
import type { DataState } from "@/app/components/ui/states";
import { formatPercent } from "@/lib/formatters";

export type SalesSummaryValues = {
  revenue: number;
  saleCount: number;
  revenueChangePct: number | null;
};

type SalesSummaryProps = {
  state?: DataState;
  values?: SalesSummaryValues | null;
};

function changePill(changePct: number | null): ReactNode {
  if (changePct == null) {
    return (
      <p className="body-xxsmall-regular rounded-full bg-grey-50 px-2.5 py-0.5 text-grey-400">
        No prior period
      </p>
    );
  }
  const positive = changePct >= 0;
  return (
    <p
      className={`body-xxsmall-regular rounded-full px-2.5 py-0.5 ${
        positive ? "bg-grey-50 text-green-500" : "bg-grey-50 text-error-500"
      }`}
    >
      {positive ? "+" : "-"}
      {formatPercent(Math.abs(changePct), { decimals: 1 })}
    </p>
  );
}

const SalesSummary = ({ state = "default", values }: SalesSummaryProps) => {
  const revenue = values?.revenue ?? 0;
  const saleCount = values?.saleCount ?? 0;
  const changePct = values?.revenueChangePct ?? null;

  const items: StatCardItem[] = [
    {
      title: "Total Revenue",
      value: revenue,
      valueFormat: { kind: "currency", compact: true },
      badge: (
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-grey-50 sm:h-10 sm:w-10">
          <Cash2 className="text-[#070D17]" />
        </div>
      ),
      bottom: (
        <>
          {changePill(changePct)}
          <p className="text-[11px] leading-4 text-grey-400 sm:body-xsmall-regular">
            vs. previous period
          </p>
        </>
      ),
    },
    {
      title: "NUMBER OF SALES",
      value: saleCount,
      valueFormat: { kind: "number" },
      badge: (
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-grey-50 sm:h-10 sm:w-10">
          <Bag className="text-yellow-700" />
        </div>
      ),
      bottom: (
        <p className="text-[11px] leading-4 text-grey-400 sm:body-xsmall-regular">
          Sales recorded this period
        </p>
      ),
    },
    {
      title: "REVENUE GROWTH",
      value: changePct ?? 0,
      valueFormat: { kind: "percent", decimals: 1, prefix: changePct != null && changePct >= 0 ? "+" : "" },
      badge: (
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 sm:h-10 sm:w-10">
          <ArrowRight className="-rotate-90 text-blue-700" />
        </div>
      ),
      bottom: (
        <p className="text-[11px] leading-4 text-grey-400 sm:body-xsmall-regular">
          {changePct == null ? "Need a prior period to compare" : "Period over period"}
        </p>
      ),
    },
  ];

  return <StatCards items={items} columns={3} state={state} />;
};

export default SalesSummary;
