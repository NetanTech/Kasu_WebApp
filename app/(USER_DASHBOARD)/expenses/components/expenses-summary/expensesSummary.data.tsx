import type { StatCardItem } from "@/app/components/ui/StatCards";
import { formatPercent } from "@/lib/formatters";

export const expensesStats: StatCardItem[] = [
  {
    title: "Total expenses",
    value: 1_110_000,
    valueFormat: { kind: "currency", compact: true },
    bottom: (
      <p className="body-xsmall-regular rounded-full text-green-400">
        {formatPercent(-10.7, { decimals: 1 })} vs previous 30 days
      </p>
    ),
  },
  {
    title: "Business operating",
    value: 700_500,
    valueFormat: { kind: "currency", compact: true },
    bottom: (
      <p className="body-xsmall-regular rounded-full text-red-500">
        +{formatPercent(13.7, { decimals: 1 })} vs previous 30 days
      </p>
    ),
  },
  {
    title: "Personal expenses",
    value: 134_400,
    valueFormat: { kind: "currency", compact: true },
    bottom: (
      <p className="body-xsmall-regular rounded-full text-green-400">
        {formatPercent(-54.1, { decimals: 1 })} vs previous 30 days
      </p>
    ),
  },
  {
    title: "Owner withdrawals",
    value: 280_000,
    valueFormat: { kind: "currency", compact: true },
    bottom: (
      <p className="body-xsmall-regular rounded-full text-green-400">
        {formatPercent(-17.6, { decimals: 1 })} vs previous 30 days
      </p>
    ),
  },
];
