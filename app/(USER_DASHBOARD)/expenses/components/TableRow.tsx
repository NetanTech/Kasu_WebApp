import { formatNaira } from "@/lib/formatters";
import { type ExpenseEntry } from "./recentOutflow.data";

export const EXPENSE_GRID =
  "grid grid-cols-2 sm:grid-cols-[1fr_2fr_1fr_1fr] gap-x-3 gap-y-3 sm:gap-x-6";

interface TableRowProps {
  expense: ExpenseEntry;
}

const TableRow = ({ expense }: TableRowProps) => (
  <div role="row" className={EXPENSE_GRID}>
    <div role="cell" className="min-w-0">
      <span className="body-xsmall-regular text-grey-300">{expense.date}</span>
    </div>

    <div role="cell" className="min-w-0">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <div className="flex min-w-0 flex-col gap-px">
          <span className="body-xsmall-medium break-words text-black">
            {expense.description}
          </span>
          <span className="body-xsmall-regular break-words text-grey-300">
            {expense.category}
          </span>
        </div>
        {expense.needsReview && (
          <button
            type="button"
            className="inline-flex shrink-0 items-center justify-center rounded-[4px] border-[0.5px] border-error-500 bg-white px-2 py-0.5 body-xxsmall-medium tracking-[-0.2px] whitespace-nowrap text-error-500 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-error-500"
          >
            Review
          </button>
        )}
      </div>
    </div>

    <div role="cell" className="min-w-0">
      <span className="body-xsmall-regular text-grey-300">{expense.type}</span>
    </div>

    <div role="cell" className="min-w-0 text-right">
      <span className="body-small-semibold tracking-[-0.28px] text-black">
        {formatNaira(expense.amount)}
      </span>
    </div>
  </div>
);

export default TableRow;
