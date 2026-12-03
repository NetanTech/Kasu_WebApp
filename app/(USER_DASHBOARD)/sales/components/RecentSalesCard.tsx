import RecentSalesFooter from "./RecentSalesFooter";
import RecentSalesHeader from "./RecentSalesHeader";
import RecentSalesTable from "./RecentSalesTable";
import { recentSales } from "./recentSales.data";

const RecentSalesCard = () => (
  <section
    aria-labelledby="recent-sales-heading"
    className="flex h-full w-full items-center rounded-xl border border-[#E7E7E7] bg-white p-6 lg:min-h-[680px]"
  >
    <div className="flex w-full flex-col gap-6">
      <div className="flex w-full flex-col gap-4">
        <RecentSalesHeader />
        <RecentSalesTable sales={recentSales} />
      </div>
      <RecentSalesFooter />
    </div>
  </section>
);

export default RecentSalesCard;
