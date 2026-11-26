"use client";
import { ArrowRight, Bag, Calendar, ChevronDown } from "@/app/components/svgs/svg";
import Button from "@/app/components/ui/Button";
import { Plus } from "lucide-react";
import React, { useState } from "react";
import StatCard from "../dashboard/components/StatCard";
import { Cash2 } from "@/app/components/svgs/sidebar";
import SalesTrend from "./components/SalesTrend";
import RecentSalesCard from "./components/RecentSalesCard";
import { BestSellingProductsCard } from "./components/best-selling-products";
import Modal from "@/app/components/ui/Modal";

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

            <div className="flex items-center gap-6">
              <button className="flex items-center gap-2 px-2.5 py-2 bg-white border border-[#e7e7e7] body-xsmall-medium text-black rounded-xl">
                <Calendar className="text-grey-400" />
                This Month (October)
                <ChevronDown className="text-grey-400" />
              </button>
              <Button variant="primary" onClick={() => setShowAddSales(true)} size="sm" leadingIcon={<Plus />}>
                Add Sales
              </Button>
            </div>
          </div>
        </div>

        <Modal title={<h4 className="font-medium text-black">Add sale</h4>} open={ showAddSales } onOpenChange={setShowAddSales}>
        <form action="" className="flex flex-col gap-4">
          
        </form>
        </Modal>
        
        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 w-full">
          <StatCard
            title="Total Revenue"
            value="₦3,850,000"
            badge={
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-grey-50">
                <Cash2 className="text-[#070D17]" />
              </div>
            }
            bottom={
              <>
                <p className="body-xxsmall-regular rounded-full text-green-500 bg-grey-50 py-0.5 px-2.5">+12%</p>
                <p className="body-xsmall-regular text-grey-400">vs. last month</p>
              </>
            }
          />
          <StatCard
            title="NUMBER OF SALES"
            value="148"
            badge={
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-grey-50">
                <Bag className="text-yellow-700" />
              </div>
            }
            bottom={
              <>
                <p className="body-xxsmall-regular rounded-full text-grey-400 bg-grey-50 py-0.5 px-2.5">+18 more</p>
                <p className="body-xsmall-regular text-grey-400">than September</p>
              </>
            }
          />
          <StatCard
            title="REVENUE GROWTH"
            value="+12.4%"
            badge={
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-blue-50">
                <ArrowRight className="text-blue-700 -rotate-90" />
              </div>
            }
            bottom={
              <>
                <div className="flex items-center gap-1 py-0.5 px-2.5 rounded-full bg-blue-50">
                    <div className="w-2 h-2 rounded-full bg-blue-500"/>
                    <p className="text-grey-600 body-xxsmall-regular">Steady upward trend</p>
                </div>
                <p className="body-xsmall-regular text-grey-400">strong demand</p>
              </>
            }
          />
        </div>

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
