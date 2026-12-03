import StatCards, { type StatCardItem } from "@/app/components/ui/StatCards";
import { formatNumber } from "@/lib/formatters";
import CustomersHeader from "./components/CustomersHeader";
import Talkto from "./who-to-talk-to/Talkto";
import TopCustomers from "./top-customers/TopCustomers";
import AllCustomersCard from "./all-customers/AllCustomersCard";

const stats: StatCardItem[] = [
  {
    title: "Active Customers",
    value: 8,
    valueFormat: { kind: "number" },
    bottom: (
      <p className="text-grey-300 body-xsmall-regular">
        Of {formatNumber(8)} total
      </p>
    ),
  },
  {
    title: "New customers",
    value: 0,
    valueFormat: { kind: "number" },
    bottom: (
      <p className="text-grey-300 body-xsmall-regular">
        First order this period
      </p>
    ),
  },
  {
    title: "Dormant",
    value: 0,
    valueFormat: { kind: "number" },
    bottom: (
      <p className="text-grey-300 body-xsmall-regular">
        No order in 21 days
      </p>
    ),
  },
  {
    title: "Average spend",
    value: 549_832,
    valueFormat: { kind: "currency", compact: true },
    bottom: (
      <p className="text-grey-300 body-xsmall-regular">
        Per active customer
      </p>
    ),
  },
];

const Page = () => {
  return (
    <div className="w-full flex flex-col gap-8 items-start">
      <div className="flex w-full flex-col gap-5.5 items-stretch">
        <CustomersHeader />

        {/* Stat Cards */}
        <StatCards items={stats} columns={4} />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 w-full">
            <Talkto />
            <TopCustomers />
        </div>

        <AllCustomersCard />

      </div>
    </div>
  );
};

export default Page;
