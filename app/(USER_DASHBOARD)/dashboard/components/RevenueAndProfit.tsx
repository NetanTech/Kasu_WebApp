"use client";

import { ChevronDown } from "lucide-react";
import React from "react";
import RevenueProfitChart from "./chart";
import { revenueProfitByYear } from "./mockData";
import { ArrowRight } from "@/app/components/svgs/svg";

const RevenueAndProfit = () => {
  return (
    <div className="p-6 bg-white border border-grey-50 rounded-xl flex flex-col gap-5 w-full">
      <div className="pb-2 flex flex-col gap-4">

        {/* Heading */}
        <div className="flex flex-col gap-2">
          <div className="flex flex-col ">
            <p className="body-large-medium text-black">Revenue and Profit</p>
            <p className="text-[12px] text-grey-400 leading-4">
              12-month commercial progression across wet and dry trading seasons
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-blue-200" />
              <p className="text-[11px] text-black leading-3.25 tracking-[0.06px] ">
                Revenue
              </p>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <p className="text-[11px] text-black leading-3.25 tracking-[0.06px] ">
                Net Profit
              </p>
            </div>

            <div className="py-1 px-2 rounded-sm flex items-center bg-blue-50">
              <p className="text-[13px] leading-4.5 tracking-[-0.08px] text-black">
                2024
              </p>
              <ChevronDown size={10} className="text-grey-400" />
            </div>
          </div>
        </div>

        {/* Chart */}
        <RevenueProfitChart data={revenueProfitByYear[2024]} />
      </div>

      {/* Insight */}
      <div className="bg-grey-50 py-2.5 px-4 rounded-lg flex items-center justify-between">
        <p className="body-xsmall-regular max-w-70">
          Profit fell mainly because rice cost 21% more from wholesale mills.
        </p>

        <button className="flex items-center gap-0.5 ">
          <p className="text-grey-400 text-[12px] leading-4 font-medium ">
            View driver breakdown
          </p>
          <ArrowRight size={10.67} className="text-grey-400" />
        </button>
      </div>
    </div>
  );
};

export default RevenueAndProfit;
