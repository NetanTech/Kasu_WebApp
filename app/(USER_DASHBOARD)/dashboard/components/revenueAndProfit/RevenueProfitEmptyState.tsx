import { ChartNoAxesColumn } from "lucide-react";

const RevenueProfitEmptyState = () => (
  <div
    role="status"
    className="flex flex-col items-center gap-3 px-6 py-4 text-center backdrop-blur-[1px]"
  >
    <div className="flex size-11 items-center justify-center rounded-full bg-blue-50 text-blue-500">
      <ChartNoAxesColumn size={22} strokeWidth={1.8} aria-hidden />
    </div>

    <div className="flex flex-col gap-1">
      <p className="body-small-medium text-black">
        No revenue and profit data yet
      </p>
      <p className="body-xsmall-regular max-w-80 text-grey-400">
        Once sales and expenses are recorded, your revenue and profit trend will
        appear here.
      </p>
    </div>
  </div>
);

export default RevenueProfitEmptyState;
