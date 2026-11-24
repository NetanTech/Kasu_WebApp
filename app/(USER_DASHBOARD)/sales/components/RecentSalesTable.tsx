import RecentSalesRow, { RECENT_SALES_GRID } from "./RecentSalesRow";
import { recentSalesColumns, type RecentSale } from "./recentSales.data";

const HEADER_ALIGNMENT = ["", "", "", "text-right", "text-center"] as const;

interface RecentSalesTableProps {
  sales: RecentSale[];
}

const RecentSalesTable = ({ sales }: RecentSalesTableProps) => (
  <div className="flex w-full flex-col gap-3">
    <div className="overflow-x-auto">
      <div role="table" aria-label="Recent sales" className="min-w-[591px]">
        <div role="rowgroup">
          <div
            role="row"
            className={`${RECENT_SALES_GRID} rounded-lg bg-[#F9F9F9]`}
          >
            {recentSalesColumns.map((column, index) => (
              <div
                role="columnheader"
                key={column}
                className={`px-3 py-2.5 body-xsmall-medium text-grey-800 ${HEADER_ALIGNMENT[index]}`}
              >
                {column}
              </div>
            ))}
          </div>
        </div>

        <div role="rowgroup" className="flex flex-col gap-8 pt-3">
          {sales.map((sale) => (
            <RecentSalesRow key={sale.id} sale={sale} />
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default RecentSalesTable;
