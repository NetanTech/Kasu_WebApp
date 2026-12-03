"use client";

import { useState } from "react";

import Button from "@/app/components/ui/Button";
import TextField from "@/app/components/ui/Textfield";

function ChevronDownIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-grey-200"
      aria-hidden="true"
    >
      <path
        d="M4.5 8.5L12 15.5L19.5 8.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const businessDetails = [
  { label: "Business name", value: "Adaeze Stores" },
  { label: "Currency", value: "Naira (₦)" },
  { label: "Appearance", value: "Light" },
];

const GeneralSettings = () => {
  const [inflationRate, setInflationRate] = useState("15");
  const [dateRange, setDateRange] = useState("Last 30 days");

  return (
    <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-2">
      <section className="flex w-full flex-col gap-6 rounded-[10px] border border-[#E7E7E7] bg-white p-6">
        <h4 className="font-medium tracking-[-0.02em] text-black">Analysis</h4>

        <div className="flex w-full flex-col gap-4">
          <div className="flex w-full flex-col gap-1">
            <label
              htmlFor="annual-inflation-rate"
              className="body-small-medium text-grey-200"
            >
              Annual inflation rate (%)
            </label>
            <TextField
              id="annual-inflation-rate"
              type="text"
              inputMode="decimal"
              value={inflationRate}
              onChange={(event) => setInflationRate(event.target.value)}
              aria-describedby="annual-inflation-helper"
              trailingIcon={<ChevronDownIcon />}
            />
          </div>

          <p
            id="annual-inflation-helper"
            className="body-xsmall-regular text-grey-200"
          >
            Used by Ask KASU to estimate real growth.
          </p>

          <div className="flex w-full flex-col gap-1">
            <label
              htmlFor="default-date-range"
              className="body-small-medium text-grey-200"
            >
              Default date range
            </label>
            <TextField
              id="default-date-range"
              type="text"
              value={dateRange}
              onChange={(event) => setDateRange(event.target.value)}
              trailingIcon={<ChevronDownIcon />}
            />
          </div>
        </div>
      </section>

      <section className="flex w-full flex-col gap-2.5 rounded-[10px] border border-[#E7E7E7] bg-[#F9F9F9] p-6">
        <div className="flex w-full flex-col gap-6">
          <h5 className="text-[20px] leading-7 font-medium tracking-[-0.02em] text-black md:text-[24px] md:leading-8">
            Business
          </h5>

          <div className="flex w-full flex-col gap-6">
            {businessDetails.map(({ label, value }) => (
              <div
                key={label}
                className="flex w-full items-center justify-between gap-4"
              >
                <span className="body-medium-regular text-grey-300">
                  {label}
                </span>
                <span className="body-large-medium text-right text-black">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <Button size="sm" variant="secondary" className="self-start text-grey-300">
          Edit business profile
        </Button>
      </section>
    </div>
  );
};

export default GeneralSettings;
