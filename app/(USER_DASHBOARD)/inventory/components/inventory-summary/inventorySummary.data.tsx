import type { StatCardItem } from "@/app/components/ui/StatCards";
import { formatNumber } from "@/lib/formatters";

export const inventoryStats: StatCardItem[] = [
  {
    title: "Inventory value",
    value: 11_110_000,
    valueFormat: { kind: "currency", compact: true },
    bottom: (
      <p className="text-grey-300 body-xsmall-regular">
        At latest purchase cost
      </p>
    ),
  },
  {
    title: "Need reordering",
    value: 0,
    valueFormat: { kind: "number" },
    bottom: (
      <p className="text-grey-300 body-xsmall-regular">Under 10 days left</p>
    ),
  },
  {
    title: "Fastest mover",
    value: "Rice",
    bottom: (
      <p className="text-grey-300 body-xsmall-regular">
        {formatNumber(0.8, { decimals: 1 })} units a day
      </p>
    ),
  },
  {
    title: "Average stock cover",
    value: 95,
    valueFormat: { kind: "number", suffix: " Days" },
    bottom: (
      <p className="text-grey-300 body-xsmall-regular">
        At current sales pace
      </p>
    ),
  },
];
