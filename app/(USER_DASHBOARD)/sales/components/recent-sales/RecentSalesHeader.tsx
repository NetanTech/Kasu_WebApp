import { ArrowRight } from "@/app/components/svgs/svg";

const RecentSalesHeader = () => (
  <div className="flex min-h-12 w-full items-center justify-between gap-4">
    <div className="flex flex-col items-start">
      <h2 id="recent-sales-heading" className="heading-6 text-black">
        Recent sales
      </h2>
      <p className="body-xsmall-regular max-w-[196px] text-grey-300">
        Latest market transactions recorded
      </p>
    </div>

    <a
      href="#"
      className="flex shrink-0 items-center gap-[2px] body-small-medium tracking-[-0.28px] text-blue-500 outline-none focus-visible:underline focus-visible:underline-offset-4"
    >
      View all sales
      <span aria-hidden="true" className="inline-flex">
        <ArrowRight size={8} className="text-blue-500" />
      </span>
    </a>
  </div>
);

export default RecentSalesHeader;
