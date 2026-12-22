import { Users } from "lucide-react";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import { Skeleton } from "@/components/ui/skeleton";
import type { DataState } from "@/app/components/ui/states";
import CustomerStat from "./CustomerStat";
import { topCustomers, type TopCustomer } from "./topCustomers.data";

type TopCustomersProps = {
  state?: DataState;
  /** Live rankings from the API. When omitted, the card shows the demo rankings. */
  items?: TopCustomer[];
};

const CustomerListSkeleton = () => (
  <div aria-hidden className="flex w-full flex-col gap-6">
    {Array.from({ length: 5 }).map((_, index) => (
      <div key={index} className="flex flex-col gap-1.5">
        <div className="flex w-full items-center justify-between">
          <Skeleton className="h-4 w-28 bg-grey-50" />
          <Skeleton className="h-4 w-20 bg-grey-50" />
        </div>
        <Skeleton className="h-2 w-full rounded-full bg-grey-50" />
      </div>
    ))}
  </div>
);

const TopCustomers = ({ state = "default", items }: TopCustomersProps) => (
  <div
    aria-busy={state === "loading"}
    className="p-5 bg-white border border-grey-50 rounded-xl flex flex-col gap-5 w-full lg:col-span-2"
  >
    <div className="flex flex-col">
      <h6 className="font-medium text-black">Top customers</h6>
      <p className="body-xsmall-regular">By spend this period</p>
    </div>

    {state === "loading" ? (
      <CustomerListSkeleton />
    ) : state === "empty" ? (
      <EmptyState
        icon={Users}
        title="No top customers yet"
        description="Customer rankings appear once orders start coming in this period."
      />
    ) : state === "error" ? (
      <ErrorState description="We couldn't load your top customers." />
    ) : (
      <div className="flex flex-col w-full gap-6">
        {(items ?? topCustomers).map((customer) => (
          <CustomerStat key={customer.name} {...customer} />
        ))}
      </div>
    )}
  </div>
);

export default TopCustomers;
