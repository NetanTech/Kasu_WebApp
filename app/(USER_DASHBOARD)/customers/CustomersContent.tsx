"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { StatCardItem } from "@/app/components/ui/StatCards";
import type { DataState } from "@/app/components/ui/states";
import { usePreviewMode, usePreviewState } from "@/app/components/ui/usePreviewState";
import { resolveBusinessId } from "@/app/lib/api/businesses";
import { authEnabled } from "@/app/lib/api/config";
import { fetchCustomers, type CustomerRow, type CustomersView } from "@/app/lib/api/customers";
import AllCustomersCard from "./all-customers/AllCustomersCard";
import type { Customer } from "./all-customers/allCustomers.data";
import CustomersHeader from "./components/customers-header/CustomersHeader";
import CustomersSummary from "./components/customers-summary/CustomersSummary";
import TopCustomers from "./top-customers/TopCustomers";
import type { TopCustomer } from "./top-customers/topCustomers.data";
import Talkto from "./who-to-talk-to/Talkto";

type CustomersContentProps = {
  previewStates?: boolean;
};

const numberStat = (title: string, value: number, bottom: string): StatCardItem => ({
  title,
  value,
  valueFormat: { kind: "number" },
  bottom: <p className="text-grey-300 body-xsmall-regular">{bottom}</p>,
});

function toSummaryStats(view: CustomersView): StatCardItem[] {
  const s = view.summary;
  const average = s.average_spend == null ? 0 : Number(s.average_spend);
  return [
    numberStat("Active Customers", s.active_customers, `${s.returning_customers} returning`),
    numberStat("New customers", s.new_customers, "This period"),
    numberStat("Dormant", s.dormant_customers, "Not seen recently"),
    {
      title: "Average spend",
      value: Number.isFinite(average) ? average : 0,
      valueFormat: { kind: "currency", compact: true },
      bottom: <p className="text-grey-300 body-xsmall-regular">Per named customer</p>,
    },
  ];
}

const toTopCustomer = (row: CustomerRow): TopCustomer => ({
  name: row.name,
  price: Number(row.revenue),
});

// The API doesn't return each customer's last order date yet, so the table shows a dash.
const toCustomerRow = (row: CustomerRow): Customer => ({
  id: row.customer_id ?? row.name,
  customer: row.name,
  orders: row.purchases,
  spend: Number(row.revenue),
  averageOrder: row.purchases > 0 ? Number(row.revenue) / row.purchases : 0,
  lastOrder: "—",
  owes: Number(row.owing),
  status: "top-customer",
});

const CustomersContent = ({ previewStates = false }: CustomersContentProps) => {
  const preview = usePreviewState(previewStates);
  const router = useRouter();
  const previewMode = usePreviewMode(previewStates);
  const [liveState, setLiveState] = useState<DataState>(
    authEnabled() ? "loading" : "empty",
  );
  const [view, setView] = useState<CustomersView | null>(null);

  useEffect(() => {
    if (previewMode || !authEnabled()) return;

    let cancelled = false;

    (async () => {
      setLiveState("loading");
      try {
        const businessId = await resolveBusinessId();
        if (!businessId) {
          router.replace("/onboarding");
          return;
        }
        const data = await fetchCustomers();
        if (cancelled) return;
        setView(data);
        setLiveState(data.summary.active_customers > 0 ? "default" : "empty");
      } catch {
        if (cancelled) return;
        setLiveState("error");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [previewMode, router]);

  const liveData = !previewMode && view !== null;
  const state = previewMode ? preview : liveState;
  // Talk-to suggestions aren't wired to the API yet, so they stay empty on live data.
  const talkState = previewMode ? preview : "empty";

  return (
    <div className="flex w-full flex-col gap-5.5 items-stretch">
      <CustomersHeader />

      <CustomersSummary
        state={state}
        stats={liveData ? toSummaryStats(view) : undefined}
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 w-full">
        <Talkto state={talkState} />
        <TopCustomers
          state={state}
          items={liveData ? view.top_customers.map(toTopCustomer) : undefined}
        />
      </div>

      <AllCustomersCard
        state={state}
        items={liveData ? view.top_customers.map(toCustomerRow) : undefined}
      />
    </div>
  );
};

export default CustomersContent;
