import { expenseColumns } from "./recentOutflow.data";
import { EXPENSE_GRID } from "./TableRow";

const HEADER_ALIGNMENT = [
  "text-left",
  "text-left",
  "text-left",
  "text-right",
] as const;

const TableHeader = () => (
  <div
    role="row"
    className={`${EXPENSE_GRID} rounded-lg bg-[#F9F9F9] px-3 py-2.5 sm:px-5`}
  >
    {expenseColumns.map((column, index) => (
      <div
        role="columnheader"
        key={column}
        className={`body-xsmall-medium min-w-0 text-grey-300 ${HEADER_ALIGNMENT[index]}`}
      >
        {column}
      </div>
    ))}
  </div>
);

export default TableHeader;
