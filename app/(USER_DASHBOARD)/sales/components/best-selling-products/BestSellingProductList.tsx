import { formatNaira } from "@/lib/formatters";
import { bestSellingProducts } from "./bestSellingProducts.data";

const BestSellingProductList = () => (
  <div className="flex w-full flex-col gap-6 lg:gap-10.5">
    {bestSellingProducts.map((product) => (
      <div key={product.id} className="flex w-full flex-col gap-1.5">
        <div className="flex w-full items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-grey-50">
              {/* Mock icon — replace with the production icon when available. */}
              
            </div>

            <div className="flex min-w-0 flex-col">
              <p className="body-xsmall-medium truncate text-black">
                {product.name}
              </p>
              <p className="body-xsmall-regular text-blue-500">
                {product.soldLabel}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-px pt-px">
            <p className="body-small-semibold tracking-[-0.28px] text-black">
              {formatNaira(product.amount)}
            </p>
            <p className="body-xxsmall-regular text-blue-500">
              {product.shareLabel}
            </p>
          </div>
        </div>

        <div className="h-3 w-full pt-1">
          <div
            role="progressbar"
            aria-label={`${product.name} share of gross turnover`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={product.progressPercent}
            className="h-2 w-full overflow-hidden rounded-full bg-grey-50"
          >
            <div
              className="h-full rounded-full bg-blue-500"
              style={{ width: `${product.progressPercent}%` }}
            />
          </div>
        </div>
      </div>
    ))}
  </div>
);

export default BestSellingProductList;
