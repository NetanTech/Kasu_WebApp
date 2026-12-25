import type { DataState } from "@/app/components/ui/states";
import RecentSalesFooter from "./RecentSalesFooter";
import RecentSalesHeader from "./RecentSalesHeader";
import RecentSalesTable from "./RecentSalesTable";
import type { RecentSale } from "./recentSales.data";

type RecentSalesCardProps = {
  state?: DataState;
  sales?: RecentSale[];
  /** Total sales for the period, shown in the footer. */
  total?: number;
  showingAll?: boolean;
  onViewAll?: () => void;
  onExport?: () => void;
  exporting?: boolean;
};

const RecentSalesCard = ({
  state = "default",
  sales = [],
  total,
  showingAll = false,
  onViewAll,
  onExport,
  exporting = false,
}: RecentSalesCardProps) => {
  const showFooter = state === "default" && sales.length > 0;

  return (
    <section
      aria-labelledby="recent-sales-heading"
      aria-busy={state === "loading"}
      className="flex h-full w-full items-center rounded-xl border border-[#E7E7E7] bg-white p-6 lg:min-h-[680px]"
    >
      <div className="flex w-full flex-col gap-6">
        <div className="flex w-full flex-col gap-4">
          <RecentSalesHeader showingAll={showingAll} onViewAll={onViewAll} />
          <RecentSalesTable sales={sales} state={state} />
        </div>
        {showFooter ? (
          <RecentSalesFooter
            shown={sales.length}
            total={total ?? sales.length}
            onExport={onExport}
            exporting={exporting}
          />
        ) : null}
      </div>
    </section>
  );
};

export default RecentSalesCard;
