"use client";

import { usePreviewState } from "@/app/components/ui/usePreviewState";
import AllCustomersCard from "./all-customers/AllCustomersCard";
import CustomersHeader from "./components/customers-header/CustomersHeader";
import CustomersSummary from "./components/customers-summary/CustomersSummary";
import TopCustomers from "./top-customers/TopCustomers";
import Talkto from "./who-to-talk-to/Talkto";

type CustomersContentProps = {
  previewStates?: boolean;
};

const CustomersContent = ({ previewStates = false }: CustomersContentProps) => {
  const state = usePreviewState(previewStates);

  return (
    <div className="flex w-full flex-col gap-5.5 items-stretch">
      <CustomersHeader />

      <CustomersSummary state={state} />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 w-full">
        <Talkto state={state} />
        <TopCustomers state={state} />
      </div>

      <AllCustomersCard state={state} />
    </div>
  );
};

export default CustomersContent;
