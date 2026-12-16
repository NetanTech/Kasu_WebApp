import { Scale } from "lucide-react";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import type { DataState } from "@/app/components/ui/states";
import type { CashBridge } from "@/app/lib/api/dashboard";
import { moneyNumber } from "@/app/lib/api/dashboard";
import { formatNaira } from "@/lib/formatters";
import { Skeleton } from "@/components/ui/skeleton";

type FromProfitToCashProps = {
  state?: DataState;
  bridge?: CashBridge | null;
};

function signedNaira(amount: number, invert = false): { text: string; className: string } {
  const v = invert ? -amount : amount;
  const text = `${v < 0 ? "−" : v > 0 ? "+" : ""}${formatNaira(Math.abs(v))}`;
  const className =
    v < 0 ? "text-error-500 body-large-medium" : "text-black body-large-medium";
  return { text, className };
}

const FromProfitToCash = ({ state = "default", bridge }: FromProfitToCashProps) => {
  const rows = bridge
    ? [
        {
          label: "Estimated net profit",
          ...signedNaira(moneyNumber(bridge.net_profit)),
        },
        {
          label: "Stock bought beyond COGS",
          ...signedNaira(moneyNumber(bridge.stock_value_increase), true),
        },
        {
          label: "Customer debts up",
          ...signedNaira(moneyNumber(bridge.customer_debt_increase), true),
        },
        {
          label: "Supplier debts up",
          ...signedNaira(moneyNumber(bridge.supplier_debt_increase)),
        },
        {
          label: "Owner withdrawals",
          ...signedNaira(moneyNumber(bridge.owner_withdrawals), true),
        },
        {
          label: "Owner capital in",
          ...signedNaira(moneyNumber(bridge.owner_capital)),
        },
        {
          label: "Unexplained difference",
          ...signedNaira(moneyNumber(bridge.unexplained_difference)),
        },
      ]
    : [];

  const closing = bridge ? moneyNumber(bridge.closing_cash) : 0;
  const opening = bridge ? moneyNumber(bridge.opening_cash) : 0;
  const movement = closing - opening;

  return (
    <div
      aria-busy={state === "loading"}
      className="p-6 bg-[#f9f9f9] border border-grey-50 rounded-xl flex flex-col gap-5 w-full lg:col-span-2"
    >
      <p className="body-large-medium text-black">From profit to cash</p>

      {state === "loading" ? (
        <div aria-hidden className="flex flex-col w-full gap-6">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center justify-between w-full"
            >
              <Skeleton className="h-4 w-32 bg-white" />
              <Skeleton className="h-4 w-20 bg-white" />
            </div>
          ))}
        </div>
      ) : state === "empty" || !bridge ? (
        <EmptyState
          icon={Scale}
          title="No cash bridge yet"
          description="Profit, unpaid sales, and spending will be reconciled here."
        />
      ) : state === "error" ? (
        <ErrorState description="We couldn't load your profit-to-cash bridge." />
      ) : (
        <div className="flex flex-col w-full gap-6">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between w-full"
            >
              <p className="text-grey-300 body-medium-regular">{row.label}</p>
              <p className={row.className}>{row.text}</p>
            </div>
          ))}
          <div className="flex items-center justify-between w-full border-t border-grey-50 pt-4">
            <p className="text-grey-900 body-medium-semibold">
              Net cash movement
            </p>
            <p
              className={
                movement < 0
                  ? "text-error-500 body-large-medium"
                  : "text-black body-large-medium"
              }
            >
              {movement < 0 ? "−" : movement > 0 ? "+" : ""}
              {formatNaira(Math.abs(movement))}
            </p>
          </div>
          <div className="flex items-center justify-between w-full">
            <p className="text-grey-300 body-medium-regular">Cash balance</p>
            <p className="text-grey-900 body-large-medium">
              {closing < 0 ? "−" : ""}
              {formatNaira(Math.abs(closing))}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default FromProfitToCash;
