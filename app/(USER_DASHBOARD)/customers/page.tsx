import React from "react";
import StatCard from "../dashboard/components/StatCard";
import { Calendar, ChevronDown } from "@/app/components/svgs/svg";
import Button from "@/app/components/ui/Button";
import { Plus } from "lucide-react";
import Talkto from "./who-to-talk-to/Talkto";
import TopCustomers from "./top-customers/TopCustomers";
import AllCustomersCard from "./all-customers/AllCustomersCard";

const Page = () => {
  return (
    <div className="w-full flex flex-col gap-8 items-start">
      <div className="flex w-full flex-col gap-5.5 items-stretch">
        <div className="flex flex-col lg:flex-row lg:items-center items-start gap-3 justify-between w-full">
          <div className="flex flex-col gap-1.5 items-start">
            <h5 className="text-black font-semibold">Customers</h5>
            <p className="body-xsmall-medium text-grey-300">
              Who buys from you, who owes you, and who to talk to.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <button className="flex items-center gap-2 px-2.5 py-2 bg-white border border-[#e7e7e7] body-xsmall-medium text-black rounded-xl">
              <Calendar className="text-grey-400" />
              This Month (October)
              <ChevronDown className="text-grey-400" />
            </button>
            
            <Button variant="primary" size="sm" leadingIcon={<Plus />}>
              Add Customer
            </Button>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 w-full">
          <StatCard
            title="Active Customers"
            value="8"
            bottom={
              <p className="text-grey-300 body-xsmall-regular">
                Of 8 total
              </p>
            }
          />
          <StatCard
            title="New customers"
            value="0"
            bottom={
              <p className="text-grey-300 body-xsmall-regular">
                First order this period
              </p>
            }
          />
          <StatCard
            title="Dormant"
            value="0"
            bottom={
              <p className="text-grey-300 body-xsmall-regular">
                No order in 21 days
              </p>
            }
          />
          <StatCard
            title="Average spend"
            value="₦549,832"
            bottom={
              <p className="text-grey-300 body-xsmall-regular">
                Per active customer
              </p>
            }
          />
        </div>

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
