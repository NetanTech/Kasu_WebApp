import { Users } from "lucide-react";
import DataTable from "@/app/components/ui/DataTable";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import type { DataState } from "@/app/components/ui/states";
import { customerColumns, customers } from "./allCustomers.data";

type AllCustomersCardProps = {
  state?: DataState;
};

const AllCustomersCard = ({ state = "default" }: AllCustomersCardProps) => (
  <section
    aria-labelledby="all-customers-heading"
    aria-busy={state === "loading"}
    className="flex w-full flex-col gap-4 rounded-xl border border-[#E7E7E7] bg-white p-4 sm:p-6"
  >
    <h2 id="all-customers-heading" className="heading-6 text-black">
      All customers
    </h2>

    <DataTable
      ariaLabel="All customers"
      columns={customerColumns}
      rows={customers}
      getRowKey={(customer) => customer.id}
      minWidth={1038}
      state={state}
      loadingRowCount={5}
      emptyState={
        <EmptyState
          icon={Users}
          title="No customers yet"
          description="Customers appear here after their first recorded purchase."
        />
      }
      errorState={
        <ErrorState description="We couldn't load your customer list." />
      }
      footer={
        <p className="body-xxsmall-regular text-grey-400">
          Walk-in sales this period (₦182,560) are not tracked per customer.
          Select a customer to see their history.
        </p>
      }
    />
  </section>
);

export default AllCustomersCard;
