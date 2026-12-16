import { WalletCards } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { MoneyMetric } from "@/app/lib/api/dashboard";
import { moneyNumber } from "@/app/lib/api/dashboard";
import { formatNaira } from "@/lib/formatters";
import BusinessDetailEmptyState from "./BusinessDetailEmptyState";
import BusinessDetailErrorState from "./BusinessDetailErrorState";
import type { BusinessDetailState } from "./businessDetails.types";

type BusinessVsPersonalData = {
  net_profit: MoneyMetric;
  personal_expenses: MoneyMetric;
  owner_withdrawals: MoneyMetric;
  retained_in_business: MoneyMetric;
};

type BusinessVsPersonalCardProps = {
  state?: BusinessDetailState;
  data?: BusinessVsPersonalData | null;
};

const BusinessVsPersonalSkeleton = () => (
  <div className="flex min-h-52 flex-1 flex-col gap-3.75">
    <Skeleton className="h-3 w-full max-w-75 rounded-md bg-grey-50" />
    <div className="flex flex-col gap-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className="flex items-center justify-between gap-4">
          <Skeleton className="h-4 w-28 bg-grey-50" />
          <Skeleton className="h-4 w-20 bg-grey-50" />
        </div>
      ))}
    </div>
    <Skeleton className="h-12 w-full rounded-lg bg-grey-50" />
  </div>
);

const BusinessVsPersonalCard = ({
  state = "default",
  data,
}: BusinessVsPersonalCardProps) => {
  const profit = moneyNumber(data?.net_profit);
  const personal = moneyNumber(data?.personal_expenses);
  const withdrawals = moneyNumber(data?.owner_withdrawals);
  const takenOut = personal + withdrawals;
  const retained = moneyNumber(data?.retained_in_business);
  const hasFigures = data != null && (profit !== 0 || takenOut !== 0);
  const barPct =
    profit > 0 ? Math.min(100, Math.round((takenOut / profit) * 100)) : takenOut > 0 ? 100 : 0;

  return (
    <div
      aria-busy={state === "loading"}
      className="flex w-full flex-col gap-3.75 rounded-lg border border-[#e7e7e7e7] bg-white p-5"
    >
      <div className="flex flex-col gap-0.5">
        <p className="body-medium-semibold text-black">Business vs personal</p>
        <p className="body-xsmall-regular text-grey-300">
          Where this period&apos;s profit went
        </p>
      </div>

      {state === "loading" ? (
        <BusinessVsPersonalSkeleton />
      ) : state === "error" ? (
        <BusinessDetailErrorState description="We couldn't load this period's profit split." />
      ) : state === "empty" || !hasFigures ? (
        <BusinessDetailEmptyState
          icon={WalletCards}
          title="No profit split yet"
          description="Once this period's profit and owner withdrawals are recorded, the split will appear here."
        />
      ) : (
        <>
          <div className="relative h-3 w-full max-w-75 overflow-hidden rounded-md bg-blue-200">
            <div
              className="absolute inset-0 h-full bg-blue-500"
              style={{ width: `${Math.max(0, 100 - barPct)}%` }}
            />
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex w-full items-center justify-between">
              <p className="body-small-regular text-grey-400">Business profit</p>
              <p className="body-small-semibold text-black">
                {formatNaira(profit)}
              </p>
            </div>
            <div className="flex w-full items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-blue-500" />
                <p className="body-small-regular text-grey-400">
                  Personal withdrawals
                </p>
              </div>
              <p className="body-small-semibold text-black">
                {formatNaira(takenOut)}
              </p>
            </div>
            <div className="flex w-full items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-blue-200" />
                <p className="body-small-regular text-grey-400">
                  Retained in business
                </p>
              </div>
              <p className="body-small-semibold text-black">
                {formatNaira(retained)}
              </p>
            </div>
          </div>

          <div className="rounded-lg bg-[#f9f9f9] p-3">
            <p className="body-xsmall-regular text-grey-400">
              Owner withdrawals are cash outflows, not business operating
              expenses.
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default BusinessVsPersonalCard;
