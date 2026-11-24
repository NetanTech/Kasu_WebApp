import StatusChip from "@/app/components/ui/StatusChip";
import React from "react";
import ScoreGauge from "./ScoreGuage";
import Link from "next/link";
import { ArrowRight3 } from "@/app/components/svgs/svg";

const BusinessHealthScore = () => {
  return (
    <div className="rounded-lg border border-[#e7e7e7e7] bg-white p-5 flex flex-col gap-3.75 w-full">
      {/* Panel Header */}
      <div className="flex items-center justify-between w-full">
        <div className="flex flex-col gap-0.5">
          <p className="body-medium-semibold text-black">
            Business vs personal
          </p>
          <p className="body-xsmall-regular text-grey-300">
            Where this month&apos;s profit went
          </p>
        </div>

        <StatusChip type="pending">Fair, improving</StatusChip>
      </div>

      <div className="flex items-center justify-center w-full">
        <ScoreGauge value={72} sweep={180} />
      </div>

      {/* Dimensions */}
      <div className="flex items-center gap-2 w-full">
        <div className="flex flex-col rounded-lg py-2 px-3 gap-2 flex-1 bg-[#f9f9f9] w-full">
          <p className="body-xxsmall-regular text-grey-300">Revenue</p>
          <p className="body-xsmall-semibold text-green-600">Strong</p>
        </div>
        <div className="flex flex-col rounded-lg py-2 px-3 gap-2 flex-1 bg-[#f9f9f9] w-full">
          <p className="body-xxsmall-regular text-grey-300">Cash flow</p>
          <p className="body-xsmall-semibold text-yellow-700">Stretched</p>
        </div>
        <div className="flex flex-col rounded-lg py-2 px-3 gap-2 flex-1 bg-[#f9f9f9] w-full">
          <p className="body-xxsmall-regular text-grey-300">Inventory</p>
          <p className="body-xsmall-semibold text-green-600">Solid</p>
        </div>
      </div>

      {/* Link */}
      <Link
        href={"/inventory"}
        className="flex items-center gap-1 body-small-semibold text-blue-500"
      >
        View breakdown
        <ArrowRight3 />
      </Link>
    </div>
  );
};

export default BusinessHealthScore;
