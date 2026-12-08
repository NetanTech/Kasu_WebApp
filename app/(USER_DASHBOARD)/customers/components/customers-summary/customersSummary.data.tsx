import type { StatCardItem } from "@/app/components/ui/StatCards";
import { formatNumber } from "@/lib/formatters";

export const customersStats: StatCardItem[] = [
  {
    title: "Active Customers",
    value: 8,
    valueFormat: { kind: "number" },
    bottom: (
      <p className="text-grey-300 body-xsmall-regular">
        Of {formatNumber(8)} total
      </p>
    ),
  },
  {
    title: "New customers",
    value: 0,
    valueFormat: { kind: "number" },
    bottom: (
      <p className="text-grey-300 body-xsmall-regular">
        First order this period
      </p>
    ),
  },
  {
    title: "Dormant",
    value: 0,
    valueFormat: { kind: "number" },
    bottom: (
      <p className="text-grey-300 body-xsmall-regular">
        No order in 21 days
      </p>
    ),
  },
  {
    title: "Average spend",
    value: 549_832,
    valueFormat: { kind: "currency", compact: true },
    bottom: (
      <p className="text-grey-300 body-xsmall-regular">
        Per active customer
      </p>
    ),
  },
];
