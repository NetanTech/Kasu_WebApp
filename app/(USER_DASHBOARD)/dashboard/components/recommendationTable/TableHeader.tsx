import { CELL_BASE, COLUMN_WIDTHS } from "./Columns";

const headerText =
  "flex-1 text-xs font-semibold leading-5 tracking-[-0.02em] text-[#6C6C6C]";

export default function TableHeader() {
  return (
    <div
      role="row"
      className="flex items-center self-stretch bg-[#F9F9F9] px-5 py-2.5 w-full"
    >
      <div role="columnheader" className={`${CELL_BASE} ${COLUMN_WIDTHS.recommendation}`}>
        <span className={headerText}>Recommendation</span>
      </div>
      <div role="columnheader" className={`${CELL_BASE} ${COLUMN_WIDTHS.reason}`}>
        <span className={headerText}>Reason</span>
      </div>
      <div role="columnheader" className={`${CELL_BASE} ${COLUMN_WIDTHS.impact}`}>
        <span className={headerText}>Expected impact</span>
      </div>
      <div role="columnheader" className={`${CELL_BASE} ${COLUMN_WIDTHS.priority}`}>
        <span className={headerText}>Priority</span>
      </div>
      <div
        role="columnheader"
        aria-label="Actions"
        className={`${CELL_BASE} ${COLUMN_WIDTHS.actions}`}
      />
    </div>
  );
}