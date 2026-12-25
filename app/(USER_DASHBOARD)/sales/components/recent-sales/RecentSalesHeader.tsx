import { ArrowRight } from "@/app/components/svgs/svg";

type RecentSalesHeaderProps = {
  showingAll?: boolean;
  onViewAll?: () => void;
};

const RecentSalesHeader = ({ showingAll = false, onViewAll }: RecentSalesHeaderProps) => (
  <div className="flex min-h-12 w-full items-center justify-between gap-4">
    <div className="flex flex-col items-start">
      <h2 id="recent-sales-heading" className="heading-6 text-black">
        Recent sales
      </h2>
      <p className="body-xsmall-regular max-w-[196px] text-grey-300">
        Latest market transactions recorded
      </p>
    </div>

    {onViewAll ? (
      <button
        type="button"
        onClick={onViewAll}
        className="flex shrink-0 items-center gap-[2px] body-small-medium tracking-[-0.28px] text-blue-500 outline-none focus-visible:underline focus-visible:underline-offset-4"
      >
        {showingAll ? "Show recent" : "View all sales"}
        <span aria-hidden="true" className="inline-flex">
          <ArrowRight size={8} className="text-blue-500" />
        </span>
      </button>
    ) : null}
  </div>
);

export default RecentSalesHeader;
