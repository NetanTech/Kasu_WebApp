import { Download04Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

type RecentSalesFooterProps = {
  /** Rows on screen and the total for the period. Demo data omits both. */
  shown?: number;
  total?: number;
  onExport?: () => void;
  exporting?: boolean;
};

const RecentSalesFooter = ({
  shown = 5,
  total = 148,
  onExport,
  exporting = false,
}: RecentSalesFooterProps) => (
  <div className="flex w-full flex-col items-start justify-between gap-x-4 gap-y-2 sm:flex-row sm:items-center">
    <p className="body-xxsmall-regular text-grey-400">
      Showing last {shown} of {total} entries
    </p>

    <button
      type="button"
      onClick={onExport}
      disabled={!onExport || exporting}
      className="flex shrink-0 items-center gap-1 text-center text-yellow-700 body-xxsmall-medium outline-none focus-visible:underline focus-visible:underline-offset-4 disabled:opacity-50"
    >
      <HugeiconsIcon
        icon={Download04Icon}
        size={12}
        strokeWidth={1.5}
        aria-hidden="true"
      />
      {exporting ? "Exporting" : "Export CSV"}
    </button>
  </div>
);

export default RecentSalesFooter;
