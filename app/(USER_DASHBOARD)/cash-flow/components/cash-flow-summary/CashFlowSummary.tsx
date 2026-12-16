import StatCards, { type StatCardItem } from "@/app/components/ui/StatCards";
import type { DataState } from "@/app/components/ui/states";
import type { OverviewPayload } from "@/app/lib/api/overview";
import { moneyNumber, pctNumber } from "@/app/lib/api/dashboard";
import { formatNaira, formatPercent } from "@/lib/formatters";

type CashFlowSummaryProps = {
  state?: DataState;
  overview?: OverviewPayload | null;
};

const CashFlowSummary = ({
  state = "default",
  overview,
}: CashFlowSummaryProps) => {
  const cashIn = moneyNumber(overview?.cash_in);
  const cashOut = moneyNumber(overview?.cash_out);
  const net = moneyNumber(overview?.net_cash_flow);
  const owed = moneyNumber(overview?.receivables);
  const balance = moneyNumber(overview?.cash_balance);
  const revChange = pctNumber(overview?.change_vs_previous_pct?.revenue);

  const items: StatCardItem[] = [
    {
      title: "Cash received",
      value: cashIn,
      valueFormat: { kind: "currency", compact: true },
      bottom: (
        <p className="text-grey-300 body-xsmall-regular">
          {revChange == null
            ? "No prior period yet"
            : `${formatPercent(revChange, { decimals: 1 })} revenue vs prior`}
        </p>
      ),
    },
    {
      title: "Cash spent",
      value: cashOut,
      valueFormat: { kind: "currency", compact: true },
      bottom: (
        <p className="text-grey-300 body-xsmall-regular">
          Paid purchases, expenses, and withdrawals
        </p>
      ),
    },
    {
      title: "Net cash movement",
      value: Math.abs(net),
      valueFormat: {
        kind: "currency",
        compact: true,
        ...(net < 0 ? { prefix: "−" as const } : {}),
      },
      bottom: (
        <p className="text-grey-300 body-xsmall-regular">
          Balance {balance < 0 ? "−" : ""}
          {formatNaira(Math.abs(balance), { compact: true })}
        </p>
      ),
    },
    {
      title: "Owed by customers",
      value: owed,
      valueFormat: { kind: "currency", compact: true },
      bottom: (
        <p className="text-grey-300 body-xsmall-regular">Open credit sales</p>
      ),
    },
  ];

  return <StatCards items={items} columns={4} state={state} />;
};

export default CashFlowSummary;
