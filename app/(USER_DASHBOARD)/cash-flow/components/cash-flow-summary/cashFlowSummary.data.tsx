import type { StatCardItem } from "@/app/components/ui/StatCards";
import { formatNaira, formatPercent } from "@/lib/formatters";

export const cashFlowStats: StatCardItem[] = [
  {
    title: "Cash received",
    value: 3_660_000,
    valueFormat: { kind: "currency", compact: true },
    bottom: (
      <p className="text-red-500 body-xsmall-regular">
        {formatPercent(-27.2, { decimals: 1 })} vs previous 30 days
      </p>
    ),
  },
  {
    title: "Cash spent",
    value: 5_410_000,
    valueFormat: { kind: "currency", compact: true },
    bottom: (
      <p className="text-green-500 body-xsmall-regular">
        {formatPercent(-7.8, { decimals: 1 })} vs previous 30 days
      </p>
    ),
  },
  {
    title: "Net cash movement",
    value: 1_750_000,
    valueFormat: { kind: "currency", compact: true, prefix: "−" },
    bottom: (
      <p className="text-grey-300 body-xsmall-regular">
        Before: −{formatNaira(841_519, { compact: true })}
      </p>
    ),
  },
  {
    title: "Owed by customers",
    value: 919_122,
    valueFormat: { kind: "currency", compact: true },
    bottom: (
      <p className="text-grey-300 body-xsmall-regular">6 customers</p>
    ),
  },
];
