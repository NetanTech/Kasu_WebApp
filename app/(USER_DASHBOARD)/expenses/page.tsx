"use client";
import { Calendar, ChevronDown, HideShow } from "@/app/components/svgs/svg";
import Button from "@/app/components/ui/Button";
import { Plus } from "lucide-react";
import { useState } from "react";
import StatCards, { type StatCardItem } from "@/app/components/ui/StatCards";
import { formatPercent } from "@/lib/formatters";
import RecentSalesTable from "./components/RecentSalesTable";
import TextField from "@/app/components/ui/Textfield";
import Modal from "@/app/components/ui/Modal";
import TextArea from "@/app/components/ui/Textarea";
import Checkbox from "@/app/components/ui/Checkbox";

const filters = ["week", "month", "year"];

const stats: StatCardItem[] = [
  {
    title: "Total expenses",
    value: 1_110_000,
    valueFormat: { kind: "currency", compact: true },
    bottom: (
      <p className="body-xsmall-regular rounded-full text-green-400">
        {formatPercent(-10.7, { decimals: 1 })} vs previous 30 days
      </p>
    ),
  },
  {
    title: "Business operating",
    value: 700_500,
    valueFormat: { kind: "currency", compact: true },
    bottom: (
      <p className="body-xsmall-regular rounded-full text-red-500">
        +{formatPercent(13.7, { decimals: 1 })} vs previous 30 days
      </p>
    ),
  },
  {
    title: "Personal expenses",
    value: 134_400,
    valueFormat: { kind: "currency", compact: true },
    bottom: (
      <p className="body-xsmall-regular rounded-full text-green-400">
        {formatPercent(-54.1, { decimals: 1 })} vs previous 30 days
      </p>
    ),
  },
  {
    title: "Owner withdrawals",
    value: 280_000,
    valueFormat: { kind: "currency", compact: true },
    bottom: (
      <p className="body-xsmall-regular rounded-full text-green-400">
        {formatPercent(-17.6, { decimals: 1 })} vs previous 30 days
      </p>
    ),
  },
];

const Page = () => {
  const [ showAddExpenses, setShowAddExpenses ] = useState(false)
  const [filter, setFilter] = useState<"week" | "month" | "year">("month");
  return (
    <div className="w-full flex flex-col gap-8 items-start">
      <div className="flex w-full flex-col gap-5.75 items-stretch">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center items-start gap-3 justify-between w-full">
          <div className="flex flex-col gap-1.5 items-start">
            <h5 className="text-black font-semibold">Expenses</h5>
            <p className="body-xsmall-medium text-grey-300">
              Business, personal and owner withdrawals, kept apart.
            </p>
          </div>

          <div className="flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:w-fit lg:gap-6">
            <button className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#e7e7e7] bg-white px-2.5 py-2 body-xsmall-medium text-black lg:w-fit">
              <Calendar className="text-grey-400" />
              This Month (October)
              <ChevronDown className="text-grey-400" />
            </button>
            <Button variant="primary" size="sm" onClick={() => setShowAddExpenses(true)} className="w-full lg:w-fit" leadingIcon={<Plus />}>
              Add expense
            </Button>
          </div>
        </div>

        <Modal title={<h4 className="font-medium text-black">Add Expense</h4>} open={ showAddExpenses } onOpenChange={setShowAddExpenses} footer={ (
          <div className="flex w-full justify-end">
            <Button size="sm" variant="primary">
              Record Expense
            </Button>
          </div>
        ) }>
        <form action="" className="flex flex-col gap-4">
          {/* Date */}
          <TextField label="Date" trailingIcon={ <Calendar /> } placeholder="04/11/2026"/>
          {/* Amount */}
          <TextField label="Amount" placeholder="4,345" trailingIcon={ <ChevronDown /> } />

          {/* Type */}
          <TextField label="Type" placeholder="Business" />

          {/* Category */}
          <TextField label="Category" placeholder="Rent"/>

          {/* Note */}
          <TextArea characterLength={200} label="Note" placeholder="Put a note in here"  />

          <Checkbox label={<p className="text-grey-300 body-xxsmall-regular">Recurring expense</p>} />
        </form>
        </Modal>

        {/* Stat Cards */}
        <StatCards items={stats} columns={4} />

        {/* Expense details */}
        <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Expense trend */}
          <div className="lg:col-span-7">
            <div className="p-6 bg-white border border-grey-50 rounded-xl flex flex-col gap-5 w-full">
              <div className="flex flex-col md:flex-row items-start md:items-center w-full justify-between gap-4">
                <div className="flex flex-col ">
                  <p className="body-large-medium text-black">Expense trend</p>
                  <p className="text-[12px] text-grey-400 leading-4">
                    Revenue progression across October batches
                  </p>
                </div>

                {/* Tab */}
                <div className="flex w-full items-center justify-between rounded-xl bg-[#f9f9f9] md:w-fit md:shrink-0">
                  {filters.map((f) => (
                    <button
                      className={`rounded-lg w-full md:w-fit px-4 capitalize py-1.5 ${filter === f ? "text-white bg-blue-500 body-small-medium shadow-[0px_1px_2px_0px_#0000000D]" : "text-grey-400 body-xsmall-medium"}`}
                      onClick={() => setFilter(f as "week" | "month" | "year")}
                      key={f}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Top cats */}
          <div className="lg:col-span-5">
            <div className="p-6 bg-white border border-grey-50 rounded-xl flex flex-col gap-5 w-full">
              <div className="flex items-center w-full justify-between">
                <div className="flex flex-col ">
                  <p className="body-large-medium text-black">Top Expense Categories</p>
                  <p className="text-[12px] text-grey-400 leading-4">
                    Highest operational cash drainer
                  </p>
                </div>

                <button>
                  <HideShow className="text-blue-600" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Recent outflow ledger */}
        <RecentSalesTable />
      </div>
    </div>
  );
};

export default Page;
