import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import StatCard, {
  type StatCardState,
  type StatValueFormat,
} from "./StatCard";

export interface StatCardItem {
  /** Stable key. Falls back to the title. */
  id?: string;
  title: string;
  value: ReactNode | number;
  /** Formats numeric values before display (e.g. compact naira or percent). */
  valueFormat?: StatValueFormat;
  /** Optional badge or icon shown in the top-right corner. */
  badge?: ReactNode;
  /** Bottom row: text, pills, or a fragment. */
  bottom: ReactNode;
  /** Per-card state. Overrides the section-level state. */
  state?: StatCardState;
  /** Extra classes for the individual card, e.g. a col-span override. */
  className?: string;
}

export interface StatCardsProps {
  items: StatCardItem[];
  /** Desktop column count. The grid stays 1 column on mobile and 2 at md. */
  columns?: 3 | 4;
  /** Default state for every card. Individual items can override it. */
  state?: StatCardState;
  className?: string;
}

const DESKTOP_COLUMNS = {
  3: "xl:grid-cols-3",
  4: "xl:grid-cols-4",
} as const;

const StatCards = ({
  items,
  columns = 4,
  state = "default",
  className,
}: StatCardsProps) => (
  <div
    className={cn(
      "grid w-full grid-cols-2 gap-4",
      DESKTOP_COLUMNS[columns],
      className,
    )}
  >
    {items.map((item, index) => {
      const isLastOdd = items.length % 2 === 1 && index === items.length - 1;

      return (
        <StatCard
          key={item.id ?? item.title}
          title={item.title}
          value={item.value}
          valueFormat={item.valueFormat}
          badge={item.badge}
          bottom={item.bottom}
          state={item.state ?? state}
          className={cn(isLastOdd && "col-span-2 xl:col-span-1", item.className)}
        />
      );
    })}
  </div>
);

export default StatCards;
