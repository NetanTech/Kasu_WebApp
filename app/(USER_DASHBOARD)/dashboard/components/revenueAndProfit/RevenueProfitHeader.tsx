import type { ReactNode } from "react";

type RevenueProfitHeaderProps = {
  yearFilter: ReactNode;
};

const RevenueProfitHeader = ({ yearFilter }: RevenueProfitHeaderProps) => (
  <div className="flex flex-col gap-2">
    <div className="flex flex-col">
      <p className="body-large-medium text-black">Revenue and Profit</p>
      <p className="text-[12px] leading-4 text-grey-400">
        12-month commercial progression across wet and dry trading seasons
      </p>
    </div>

    <div className="flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-1">
        <div className="h-3 w-3 rounded-full bg-blue-200" />
        <p className="text-[11px] leading-3.25 tracking-[0.06px] text-black">
          Revenue
        </p>
      </div>

      <div className="flex items-center gap-1">
        <div className="h-3 w-3 rounded-full bg-blue-500" />
        <p className="text-[11px] leading-3.25 tracking-[0.06px] text-black">
          Net Profit
        </p>
      </div>

      {yearFilter}
    </div>
  </div>
);

export default RevenueProfitHeader;
