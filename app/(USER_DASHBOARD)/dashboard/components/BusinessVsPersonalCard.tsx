import React from "react";

const BusinessVsPersonalCard = () => {
  return (
    <div className="rounded-lg border border-[#e7e7e7e7] bg-white p-5 flex flex-col gap-3.75 w-full">
      {/* Panel Header */}
      <div className="flex flex-col gap-0.5">
        <p className="body-medium-semibold text-black">Business vs personal</p>
        <p className="body-xsmall-regular text-grey-300">
          Where this month&apos;s profit went
        </p>
      </div>

      {/* Profit Split Bar */}
      <div className="w-75 rounded-md bg-blue-200 h-3 overflow-hidden relative">
        <div className="absolute inset-0 h-full w-[80%] bg-blue-500" />
      </div>

      {/* Breakdown */}
      <div className="flex flex-col gap-3">
        {/* rows */}
        <div className="flex items-center justify-between w-full">
            <div className="flex gap-2 items-center">
                <p className="body-small-regular text-grey-400">Business profit</p>
            </div>
          <p className="body-small-semibold text-black">₦450,000</p>
        </div>
        <div className="flex items-center justify-between w-full">
            <div className="flex gap-2 items-center">
                <div className="w-2 h-2 rounded-full bg-blue-500"/>
                <p className="body-small-regular text-grey-400">Personal withdrawals</p>
            </div>
          <p className="body-small-semibold text-black">₦380,000</p>
        </div>
        <div className="flex items-center justify-between w-full">
            <div className="flex gap-2 items-center">
                <div className="w-2 h-2 rounded-full bg-blue-200"/>
                <p className="body-small-regular text-grey-400">Retained in business</p>
            </div>
          <p className="body-small-semibold text-black">₦70,000</p>
        </div>
      </div>

      {/* Note */}
      <div className="rounded-lg bg-[#f9f9f9] p-3">
        <p className="body-xsmall-regular text-grey-400">Owner withdrawals are cash outflows, not business operating expenses.</p>
      </div>
    </div>
  );
};

export default BusinessVsPersonalCard;
