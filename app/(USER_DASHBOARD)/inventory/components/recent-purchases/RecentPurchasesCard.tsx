import DataTable from "@/app/components/ui/DataTable";
import { purchaseColumns, purchases } from "./recentPurchases.data";

const RecentPurchasesCard = () => (
  <section
    aria-labelledby="recent-purchases-heading"
    className="flex w-full flex-col gap-4 rounded-xl border border-[#E7E7E7] bg-[#F9F9F9] p-4 sm:p-6"
  >
    <h2 id="recent-purchases-heading" className="heading-6 text-black">
      Recent purchases
    </h2>

    <DataTable
      ariaLabel="Recent purchases"
      columns={purchaseColumns}
      rows={purchases}
      getRowKey={(purchase) => purchase.id}
      rowGap="gap-7"
      headerClassName="bg-blue-50"
      footer={
        <p className="body-xxsmall-regular text-grey-400">
          Profit counts the cost of goods when they are sold, so recording
          stock does not change profit.
        </p>
      }
    />
  </section>
);

export default RecentPurchasesCard;
