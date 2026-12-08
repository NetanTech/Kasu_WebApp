import { ArrowRight } from "@/app/components/svgs/svg";
import type { DataState } from "@/app/components/ui/states";
import BestSellingProductList from "./BestSellingProductList";

type BestSellingProductsCardProps = {
  state?: DataState;
};

const BestSellingProductsCard = ({
  state = "default",
}: BestSellingProductsCardProps) => (
  <section
    aria-labelledby="best-selling-products-heading"
    aria-busy={state === "loading"}
    className="flex h-fit w-full flex-col justify-between gap-5 rounded-xl border border-[#E7E7E7] bg-white p-6 lg:h-full"
  >
    <div className="flex w-full flex-col gap-8">
      <div className="flex w-full items-center justify-between gap-4">
        <div className="flex flex-col items-start">
          <h2
            id="best-selling-products-heading"
            className="heading-6 text-black"
          >
            Best-selling products
          </h2>
          <p className="body-xsmall-regular text-grey-300">
            Top contributors to October gross turnover
          </p>
        </div>

        <a
          href="#"
          className="flex shrink-0 items-center gap-0.5 body-xsmall-medium text-blue-500 outline-none focus-visible:underline focus-visible:underline-offset-4"
        >
          View all
          <span aria-hidden="true" className="inline-flex">
            <ArrowRight size={8} className="text-blue-500" />
          </span>
        </a>
      </div>

      <BestSellingProductList state={state} />
    </div>

    {state === "default" ? (
      <div className="flex w-full flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-xl bg-[#F4F4F2] px-4 py-4">
        <div className="flex min-w-0 items-center gap-2">
          {/* Mock icon — replace with the production icon when available. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="size-4 shrink-0 text-blue-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <rect x="2" y="3" width="12" height="11" rx="2" />
            <path d="M2 6.5h12M5 2v3M11 2v3" />
            <path
              d="m6 10.5 1.5 1.5L10.5 9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <p className="body-xsmall-medium text-black">
            Rice stock running low (8 bags left)
          </p>
        </div>

        <button
          type="button"
          className="shrink-0 rounded-lg border border-[#e7e7e7] px-4 py-3 body-xsmall-medium text-black outline-none focus-visible:underline focus-visible:underline-offset-4"
        >
          Reorder
        </button>
      </div>
    ) : null}
  </section>
);

export default BestSellingProductsCard;
