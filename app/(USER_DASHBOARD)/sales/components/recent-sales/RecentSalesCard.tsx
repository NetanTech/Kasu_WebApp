import type { DataState } from "@/app/components/ui/states";
import RecentSalesFooter from "./RecentSalesFooter";
import RecentSalesHeader from "./RecentSalesHeader";
import RecentSalesTable from "./RecentSalesTable";
import { recentSales } from "./recentSales.data";

type RecentSalesCardProps = {
  state?: DataState;
};

const RecentSalesCard = ({ state = "default" }: RecentSalesCardProps) => {
  const showFooter = state === "default";

  return (
    <section
      aria-labelledby="recent-sales-heading"
      aria-busy={state === "loading"}
      className="flex h-full w-full items-center rounded-xl border border-[#E7E7E7] bg-white p-6 lg:min-h-[680px]"
    >
      <div className="flex w-full flex-col gap-6">
        <div className="flex w-full flex-col gap-4">
          <RecentSalesHeader />
          <RecentSalesTable sales={recentSales} state={state} />
        </div>
        {showFooter ? <RecentSalesFooter /> : null}
      </div>
    </section>
  );
};

export default RecentSalesCard;
