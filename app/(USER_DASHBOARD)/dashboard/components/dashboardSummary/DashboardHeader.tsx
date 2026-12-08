import { Suspense } from "react";
import { connection } from "next/server";
import { Calendar, ChevronDown } from "@/app/components/svgs/svg";
import { RefreshCcw } from "lucide-react";

const getTime = () => {
  const hourNow = new Date().getHours();
  if (hourNow < 12) return "Good Morning";
  if (hourNow < 18) return "Good Afternoon";
  return "Good Evening";
};

const Greeting = async () => {
  await connection();

  return <h5 className="font-medium">{getTime()}, John Doe</h5>;
};

const DashboardHeader = () => {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center items-start gap-3 justify-between w-full">
      <div className="flex flex-col gap-2 items-start">
        <Suspense fallback={<h5 className="font-medium">Hello, John Doe</h5>}>
          <Greeting />
        </Suspense>
        <p className="body-xsmall-medium text-grey-300">
          {"Here's how your business is doing this month."}
        </p>
      </div>

      <div className="flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:w-fit lg:gap-6">
        <button
          type="button"
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#e7e7e7] bg-white px-2.5 py-2 body-xsmall-medium text-black lg:w-fit"
        >
          <RefreshCcw className="size-4  text-grey-400" />
          Refresh
          
        </button>
        <button
          type="button"
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#e7e7e7] bg-white px-2.5 py-2 body-xsmall-medium text-black lg:w-fit"
        >
          <Calendar className="text-grey-400" />
          This Month
          <ChevronDown className="text-grey-400" />
        </button>
      </div>
    </div>
  );
};

export default DashboardHeader;
