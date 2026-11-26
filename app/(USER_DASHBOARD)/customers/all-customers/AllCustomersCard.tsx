import DataTable from "@/app/components/ui/DataTable";
import { customerColumns, customers } from "./allCustomers.data";

const AllCustomersCard = () => (
  <section
    aria-labelledby="all-customers-heading"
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
