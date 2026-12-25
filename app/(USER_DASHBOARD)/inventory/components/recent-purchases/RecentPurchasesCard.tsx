import { ShoppingCart } from "lucide-react";
import DataTable from "@/app/components/ui/DataTable";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import type { DataState } from "@/app/components/ui/states";
import { purchaseColumns, purchases, type Purchase } from "./recentPurchases.data";

type RecentPurchasesCardProps = {
  state?: DataState;
  /** Live purchase rows. When omitted, the table shows the demo rows. */
  items?: Purchase[];
};

const RecentPurchasesCard = ({
  state = "default",
  items,
}: RecentPurchasesCardProps) => (
  <section
    aria-labelledby="recent-purchases-heading"
    aria-busy={state === "loading"}
    className="flex w-full flex-col gap-4 rounded-xl border border-[#E7E7E7] bg-[#F9F9F9] p-4 sm:p-6"
  >
    <h2 id="recent-purchases-heading" className="heading-6 text-black">
      Recent purchases
    </h2>

    <DataTable
      ariaLabel="Recent purchases"
      columns={purchaseColumns}
      rows={items ?? purchases}
      getRowKey={(purchase) => purchase.id}
      rowGap="gap-7"
      headerClassName="bg-blue-50"
      state={state}
      emptyState={
        <EmptyState
          icon={ShoppingCart}
          title="No purchases yet"
          description="Stock purchases you record will be listed here."
        />
      }
      errorState={
        <ErrorState description="We couldn't load your recent purchases." />
      }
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
