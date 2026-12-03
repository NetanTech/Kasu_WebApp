"use client";
import { ArrowRight, Bag, Calendar, ChevronDown } from "@/app/components/svgs/svg";
import Button from "@/app/components/ui/Button";
import { Plus } from "lucide-react";
import React, { useState } from "react";
import StatCards, { type StatCardItem } from "@/app/components/ui/StatCards";
import { formatPercent } from "@/lib/formatters";
import { Cash2 } from "@/app/components/svgs/sidebar";
import SalesTrend from "./components/SalesTrend";
import RecentSalesCard from "./components/RecentSalesCard";
import { BestSellingProductsCard } from "./components/best-selling-products";
import Modal from "@/app/components/ui/Modal";
import TextField from "@/app/components/ui/Textfield";

const stats: StatCardItem[] = [
  {
    title: "Total Revenue",
    value: 3_850_000,
    valueFormat: { kind: "currency", compact: true },
    badge: (
      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-grey-50 sm:h-10 sm:w-10">
        <Cash2 className="text-[#070D17]" />
      </div>
    ),
    bottom: (
      <>
        <p className="body-xxsmall-regular rounded-full text-green-500 bg-grey-50 py-0.5 px-2.5">
          +{formatPercent(12)}
        </p>
        <p className="text-[11px] leading-4 text-grey-400 sm:body-xsmall-regular">vs. last month</p>
      </>
    ),
  },
  {
    title: "NUMBER OF SALES",
    value: 148,
    valueFormat: { kind: "number" },
    badge: (
      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-grey-50 sm:h-10 sm:w-10">
        <Bag className="text-yellow-700" />
      </div>
    ),
    bottom: (
      <>
        <p className="body-xxsmall-regular rounded-full text-grey-400 bg-grey-50 py-0.5 px-2.5">
          +18 more
        </p>
        <p className="text-[11px] leading-4 text-grey-400 sm:body-xsmall-regular">than September</p>
      </>
    ),
  },
  {
    title: "REVENUE GROWTH",
    value: 12.4,
    valueFormat: { kind: "percent", decimals: 1, prefix: "+" },
    badge: (
      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 sm:h-10 sm:w-10">
        <ArrowRight className="text-blue-700 -rotate-90" />
      </div>
    ),
    bottom: (
      <>
        <div className="flex items-center gap-1 py-0.5 px-2.5 rounded-full bg-blue-50">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
          <p className="text-grey-600 body-xxsmall-regular">
            Steady upward trend
          </p>
        </div>
        <p className="text-[11px] leading-4 text-grey-400 sm:body-xsmall-regular">strong demand</p>
      </>
    ),
  },
];

const Page = () => {
  const [showAddSales, setShowAddSales] = useState(false)
  return (
    <div className="w-full flex flex-col gap-8 items-start">
      <div className="flex w-full flex-col gap-5.75 items-stretch">
        <div className="flex flex-col gap-1.75">
          <div className="flex items-center gap-1">
            <p className="uppercase text-[11px] leading-4 tracking-[0.55px] text-grey-200">
              TRADING LEDGER
            </p>
            <div className="w-1 h-1 rounded-full bg-grey-400" />
            <p className="text-[11px] text-yellow-500 leading-4 tracking-[0.33px]">
              Updated 10m ago
            </p>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-center items-start gap-3 justify-between w-full">
            <div className="flex flex-col gap-1.5 items-start">
              <h5 className="text-black font-semibold">Sales</h5>
              <p className="body-xsmall-medium text-grey-300">
                See how your business is selling across all store channels.
              </p>
            </div>

            <div className="flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:w-fit lg:gap-6">
              <button
                type="button"
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#e7e7e7] bg-white px-2.5 py-2 body-xsmall-medium text-black lg:w-fit"
              >
                <Calendar className="text-grey-400" />
                This Month
                <ChevronDown className="text-grey-400" />
              </button>
              <Button variant="primary" onClick={() => setShowAddSales(true)} size="sm" className="w-full lg:w-fit" leadingIcon={<Plus />}>
                Add Sales
              </Button>
            </div>
          </div>
        </div>

        <Modal title={<h4 className="font-medium text-black">Add sale</h4>} open={ showAddSales } onOpenChange={setShowAddSales} footer={ (
          <div className="flex w-full justify-end">
            <Button size="sm" variant="primary">
              Record Sale
            </Button>
          </div>
        ) }>
        <form action="" className="flex flex-col gap-4">
          {/* Date */}
          <TextField label="Date" trailingIcon={ <Calendar /> } placeholder="04/11/2026"/>
          {/* Product */}
          <TextField label="Product" placeholder="Rice" trailingIcon={ <ChevronDown /> } />

          {/* Qunatity */}
          <TextField label="Price Per Unit (₦)" placeholder="1" />

          {/* Customer */}
          <TextField label="Customer" placeholder="Mr Chidi"/>

          {/* Payment */}
          <TextField label="Payment" placeholder="Paid now"/>

          <div className="bg-grey-50 p-4 rounded-[10px]">
            <p className="body-small-regular">Total <span className="body-small-medium">₦89,462</span>. Estimated gross profit ₦3,992 (4% margin).</p>
          </div>
        </form>
        </Modal>
        
        {/* Stat Cards */}
        <StatCards items={stats} columns={3} />

        {/* Sales Trend */}
        <SalesTrend />

        {/* Sales cards */}
        <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BestSellingProductsCard />
          </div>
          <div className="lg:col-span-7">
            <RecentSalesCard />
          </div>
        </div>
      </div>

    </div>
  );
};

export default Page;
