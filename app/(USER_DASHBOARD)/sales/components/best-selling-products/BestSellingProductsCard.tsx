import { ArrowRight } from "@/app/components/svgs/svg";
import type { DataState } from "@/app/components/ui/states";
import BestSellingProductList from "./BestSellingProductList";
import type { BestSellingProduct } from "./bestSellingProducts.data";

type BestSellingProductsCardProps = {
  state?: DataState;
  products?: BestSellingProduct[];
};

const BestSellingProductsCard = ({
  state = "default",
  products,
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
            Top contributors to this period&apos;s revenue
          </p>
        </div>

        <span className="flex shrink-0 items-center gap-0.5 body-xsmall-medium text-grey-300">
          Top {Math.min(products?.length ?? 0, 5) || "—"}
          <span aria-hidden="true" className="inline-flex">
            <ArrowRight size={8} className="text-grey-300" />
          </span>
        </span>
      </div>

      <BestSellingProductList state={state} products={products} />
    </div>
  </section>
);

export default BestSellingProductsCard;
