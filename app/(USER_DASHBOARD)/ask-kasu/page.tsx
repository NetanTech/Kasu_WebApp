"use client";

import { useState } from "react";
import Button from "@/app/components/ui/Button";
import { cn } from "@/lib/utils";
import ChatComposer from "./components/composer/ChatComposer";
import { localSubmitMessage, localUploadFile } from "./components/composer/demoAdapters";

type TimePeriod = "7d" | "30d" | "60d";

const timePeriods: { value: TimePeriod; label: string }[] = [
  { value: "7d", label: "7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "60d", label: "Last 60 days" },
];

const Page = () => {
  const [activePeriod, setActivePeriod] = useState<TimePeriod>("30d");

  return (
    <div className="w-full flex flex-col gap-8 items-start h-full">
      <div className="flex w-full flex-col gap-5.75 items-stretch">
        <div className="flex flex-col lg:flex-row lg:items-end items-start gap-4 justify-between w-full">
          <div className="flex flex-col gap-2">
            <h5 className="text-black font-semibold">
              Ask KASU
            </h5>
            <p className="text-sm text-grey-300 leading-5 tracking-[-0.28px]">
              Answers come from your recorded sales and expenses.
            </p>
          </div>

          <div className="flex w-full lg:w-auto items-center gap-2">
            {timePeriods.map(({ value, label }) => (
              <Button
                key={value}
                variant="secondary"
                size="sm"
                onClick={() => setActivePeriod(value)}
                className={cn(
                  "px-4 py-2",
                  activePeriod === value &&
                    "bg-blue-500 text-grey-50 border-[#E7E7E7] " +
                      "enabled:hover:bg-blue-400 enabled:hover:border-blue-600 enabled:hover:text-white " +
                      "enabled:active:bg-blue-700 enabled:active:border-blue-700 enabled:active:text-white " +
                      "enabled:focus-visible:bg-blue-700 enabled:focus-visible:border-blue-700 enabled:focus-visible:text-white " +
                      "disabled:bg-blue-500 disabled:border-[#E7E7E7] disabled:text-grey-50"
                )}
              >
                {label}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 w-full h-full" />

      <ChatComposer
        onSubmit={localSubmitMessage}
        uploadFile={localUploadFile}
      />
    </div>
  );
};

export default Page;