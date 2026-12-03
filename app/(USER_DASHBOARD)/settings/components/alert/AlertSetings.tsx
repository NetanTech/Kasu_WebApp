"use client";

import { useState } from "react";

import Button from "@/app/components/ui/Button";
import TextField from "@/app/components/ui/Textfield";

const DEFAULT_THRESHOLDS = {
  lowStockDays: "16",
  spendingIncrease: "25",
  personalUse: "80",
};

const thresholds = [
  {
    id: "low-stock-days",
    label: "Warn when a product has fewer than",
    unit: "days of stock",
    key: "lowStockDays",
  },
  {
    id: "spending-increase",
    label: "Flag a spending category up more than",
    unit: "% vs last period",
    key: "spendingIncrease",
  },
  {
    id: "personal-use",
    label: "Warn when personal use passes",
    unit: "% of profit",
    key: "personalUse",
  },
] as const;

function ChevronDownIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-[#121212]"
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

const AlertSetings = () => {
  const [values, setValues] = useState(DEFAULT_THRESHOLDS);

  const restoreDefaults = () => setValues(DEFAULT_THRESHOLDS);

  return (
    <section className="flex w-full flex-col gap-4 rounded-[10px] border border-[#E7E7E7] bg-white p-6">
      <div className="flex w-full flex-col gap-4">
        <h5 className="text-[20px] leading-7 font-medium tracking-[-0.02em] text-black md:text-[24px] md:leading-8">
          Alert thresholds
        </h5>
        <p className="body-xsmall-regular text-grey-300">
          These control the alerts on your Dashboard, Expenses and Inventory
          screens.
        </p>
      </div>

      <div className="flex w-full flex-col gap-6">
        <div className="flex w-full flex-col gap-4">
          {thresholds.map(({ id, label, unit, key }) => (
            <div
              key={id}
              className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <label
                htmlFor={id}
                className="body-medium-regular text-grey-700"
              >
                {label}
              </label>

              <div className="flex items-center gap-4">
                <div className="w-20">
                  <TextField
                    id={id}
                    type="text"
                    inputMode="decimal"
                    value={values[key]}
                    onChange={(event) =>
                      setValues((current) => ({
                        ...current,
                        [key]: event.target.value,
                      }))
                    }
                    trailingIcon={<ChevronDownIcon />}
                  />
                </div>
                <span className="body-medium-regular text-black">{unit}</span>
              </div>
            </div>
          ))}
        </div>

        <Button
          size="sm"
          variant="secondary"
          className="self-start text-grey-300"
          onClick={restoreDefaults}
        >
          Restore defaults
        </Button>
      </div>
    </section>
  );
};

export default AlertSetings;
