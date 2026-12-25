import { ReceiptText } from "lucide-react";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import { Skeleton } from "@/components/ui/skeleton";
import type { DataState } from "@/app/components/ui/states";
import RecentSalesRow, { RECENT_SALES_GRID } from "./RecentSalesRow";
import { recentSalesColumns, type RecentSale } from "./recentSales.data";

const HEADER_ALIGNMENT = ["", "", "", "text-right", "text-center"] as const;

interface RecentSalesTableProps {
  sales: RecentSale[];
  state?: DataState;
}

const RecentSalesTable = ({ sales, state = "default" }: RecentSalesTableProps) => {
  if (state === "empty") {
    return (
      <EmptyState
        icon={ReceiptText}
        title="No sales in this period"
        description="Sales recorded in this period will show up here as soon as they are saved."
      />
    );
  }

  if (state === "error") {
    return <ErrorState description="We couldn't load your recent sales." />;
  }

  return (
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
            {state === "loading"
              ? Array.from({ length: 4 }).map((_, index) => (
                  <div
                    role="row"
                    key={`sale-skeleton-${index}`}
                    aria-hidden
                    className={RECENT_SALES_GRID}
                  >
                    {Array.from({ length: 5 }).map((__, cellIndex) => (
                      <div role="cell" key={cellIndex} className="px-3">
                        <Skeleton className="h-4 w-full max-w-24 bg-grey-50" />
                      </div>
                    ))}
                  </div>
                ))
              : sales.map((sale) => (
                  <RecentSalesRow key={sale.id} sale={sale} />
                ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentSalesTable;
