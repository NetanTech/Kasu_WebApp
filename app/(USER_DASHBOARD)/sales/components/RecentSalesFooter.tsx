import { Download04Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const RecentSalesFooter = () => (
  <div className="flex h-[18px] w-full items-center justify-between gap-4">
    <p className="body-xxsmall-regular text-grey-400">
      Showing last 5 of 148 entries
    </p>

    <button
      type="button"
      className="flex shrink-0 items-center gap-1 text-center text-yellow-700 body-xxsmall-medium outline-none focus-visible:underline focus-visible:underline-offset-4"
    >
      <HugeiconsIcon
        icon={Download04Icon}
        size={12}
        strokeWidth={1.5}
        aria-hidden="true"
      />
      Export Ledger (PDF/Excel)
    </button>
  </div>
);

export default RecentSalesFooter;
