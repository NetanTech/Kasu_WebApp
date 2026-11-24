"use client"
import StatusChip from "@/app/components/ui/StatusChip";
import { CELL_BASE, COLUMN_WIDTHS } from "./Columns";

// Maps priority to the StatusChip variant used in the design.
// Adjust to match the variants your StatusChip actually exposes.
const PRIORITY_VARIANT: Record<
  Priority,
  "failed" | "pending" | "successful" | "neutral"
> = {
  High: "failed",
  Medium: "pending",
  Low: "successful",
};

interface TableRowProps {
  item: Recommendation;
  onMenuClick?: (item: Recommendation) => void;
}

export default function TableRow({ item, onMenuClick }: TableRowProps) {
  return (
    <div
      role="row"
      className="flex items-center self-stretch px-5 py-3.5 "
    >
      <div
        role="cell"
        className={`${CELL_BASE} ${COLUMN_WIDTHS.recommendation}`}
      >
        <span className="flex-1 text-sm font-medium leading-5 tracking-[-0.02em] text-black">
          {item.recommendation}
        </span>
      </div>

      <div role="cell" className={`${CELL_BASE} ${COLUMN_WIDTHS.reason}`}>
        <span className="flex-1 text-sm font-normal leading-5 tracking-[-0.02em] text-grey-400">
          {item.reason}
        </span>
      </div>

      <div role="cell" className={`${CELL_BASE} ${COLUMN_WIDTHS.impact}`}>
        <span className="flex-1 text-sm font-normal leading-5 tracking-[-0.02em] text-grey-400">
          {item.expectedImpact}
        </span>
      </div>

      <div role="cell" className={`${CELL_BASE} ${COLUMN_WIDTHS.priority}`}>
        <StatusChip type={PRIORITY_VARIANT[item.priority]}>
          {item.priority}
        </StatusChip>
      </div>

      <div role="cell" className={`${CELL_BASE} ${COLUMN_WIDTHS.actions}`}>
        <button
          type="button"
          aria-label={`More actions for ${item.recommendation}`}
          onClick={() => onMenuClick?.(item)}
          className="flex size-4 shrink-0 items-center justify-center rounded focus-visible:outline-2 focus-visible:outline-blue-500"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="#505050"
            aria-hidden="true"
          >
            <circle cx="2.4" cy="8" r="1.4" />
            <circle cx="8" cy="8" r="1.4" />
            <circle cx="13.6" cy="8" r="1.4" />
          </svg>
        </button>
      </div>
    </div>
  );
}
