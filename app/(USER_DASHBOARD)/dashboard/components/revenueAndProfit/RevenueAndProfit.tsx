"use client";

import { useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import RevenueProfitChart from "./RevenueProfitChart";
import RevenueProfitHeader from "./RevenueProfitHeader";
import RevenueProfitInsight from "./RevenueProfitInsight";
import RevenueProfitYearFilter from "./RevenueProfitYearFilter";
import {
  availableYears,
  getSelectableYears,
  insightByYear,
  revenueProfitByYear,
} from "./revenueProfit.data";
import type { RevenueProfitState } from "./revenueProfit.types";

type RevenueAndProfitProps = {
  state?: RevenueProfitState;
  className?: string;
};

// Read the calendar year on the client without making prerendering unstable.
const subscribeToYear = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => availableYears[0] ?? 0;

const RevenueAndProfit = ({
  state = "default",
  className,
}: RevenueAndProfitProps) => {
  const currentYear = useSyncExternalStore(
    subscribeToYear,
    getClientYear,
    getServerYear,
  );
  const selectableYears = getSelectableYears(currentYear);
  const [selectedYear, setSelectedYear] = useState(availableYears[0] ?? 0);
  const activeYear = selectableYears.includes(selectedYear)
    ? selectedYear
    : (selectableYears[0] ?? selectedYear);

  const data = revenueProfitByYear[activeYear] ?? [];
  const resolvedState =
    state === "default" && data.length === 0 ? "empty" : state;

  return (
    <section
      className={cn(
        "flex w-full flex-col gap-5 rounded-xl border border-grey-50 bg-white p-6",
        className,
      )}
    >
      <div className="flex flex-col gap-4 pb-2">
        <RevenueProfitHeader
          yearFilter={
            <RevenueProfitYearFilter
              years={selectableYears}
              value={activeYear}
              onChange={setSelectedYear}
            />
          }
        />

        <RevenueProfitChart data={data} state={resolvedState} />
      </div>

      <RevenueProfitInsight
        text={insightByYear[activeYear]}
        state={resolvedState}
      />
    </section>
  );
};

export default RevenueAndProfit;
