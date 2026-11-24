import StatusChip from "@/app/components/ui/StatusChip";
import React from "react";

const InflationGrowthCard = () => {
  return (
    <div className="rounded-lg border border-[#e7e7e7e7] bg-white p-5 flex flex-col gap-3.75 w-full">
      {/* Panel Header */}
      <div className="flex items-center justify-between w-full">
        <div className="flex flex-col gap-0.5">
          <p className="body-medium-semibold text-black">
            Growth after inflation
          </p>
          <p className="body-xsmall-regular text-grey-300">
            Is the business really growing?
          </p>
        </div>

        <StatusChip type="successful">Real growth</StatusChip>
      </div>

      {/* Growth */}
      <div className="py-3 px-4 flex flex-col gap-1 rounded-lg bg-blue-50">
        <p className="body-xsmall-medium text-400">Real revenue growth</p>
        <h5 className="font-semibold text-blue-500">+4.3%</h5>
      </div>

      {/* Bar block */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between w-full">
          <p className="body-xsmall-regular text-grey-400">Revenue growth</p>
          <p className="body-xsmall-semibold text-black">20.0%</p>
        </div>
        <div className="w-full rounded-md bg-blue-200 h-3 overflow-hidden relative">
          <div className="absolute inset-0 h-full w-[80%] bg-blue-500" />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between w-full">
          <p className="body-xsmall-regular text-grey-400">General inflation</p>
          <p className="body-xsmall-semibold text-black">15.0%</p>
        </div>
        <div className="w-full rounded-md bg-grey-50 h-3 overflow-hidden relative">
          <div className="absolute inset-0 h-full w-[80%] bg-grey-200" />
        </div>
      </div>

      {/* Note */}
      <div className="bg-yellow-50 rounded-lg p-3">
        <p className="body-xsmall-regular text-grey-400">
          Your input costs rose 19.7%, above general inflation.
        </p>
      </div>
    </div>
  );
};

export default InflationGrowthCard;
