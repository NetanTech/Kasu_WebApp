import PaymentStatusBadge from "./PaymentStatusBadge";
import { formatNaira } from "@/lib/formatters";
import { type RecentSale } from "./recentSales.data";

export const RECENT_SALES_GRID =
  "grid grid-cols-[88px_107px_minmax(82px,1fr)_66px_96px] gap-x-[38px]";

interface RecentSalesRowProps {
  sale: RecentSale;
}

const RecentSalesRow = ({ sale }: RecentSalesRowProps) => (
  <div role="row" className={RECENT_SALES_GRID}>
    <div role="cell" className="min-w-0 px-3">
      <div className="flex flex-col gap-px">
        <span className="body-xsmall-medium self-stretch text-black">
          {sale.day}
        </span>
        <span className="body-xsmall-regular self-stretch text-grey-300">
          {sale.time}
        </span>
      </div>
    </div>

    <div role="cell" className="min-w-0 px-3">
      <div className="flex flex-col">
        <span className="body-xsmall-medium self-stretch whitespace-pre-line text-black">
          {sale.product}
        </span>
        <span className="body-xsmall-regular self-stretch text-grey-300">
          {sale.quantity}
        </span>
      </div>
    </div>

    <div role="cell" className="min-w-0 px-3">
      {sale.buyerStyle === "footnote" ? (
        <span
          className="italic text-[13px] leading-[18px] tracking-[-0.08px] whitespace-pre-line text-grey-300"
          style={{ fontFeatureSettings: "'liga' off, 'clig' off" }}
        >
          {sale.buyer}
        </span>
      ) : (
        <span className="body-small-medium tracking-[-0.28px] whitespace-pre-line text-black">
          {sale.buyer}
        </span>
      )}
    </div>

    <div role="cell" className="min-w-0 px-3 text-right">
      <span className="body-small-semibold tracking-[-0.28px] text-black">
        {formatNaira(sale.amount)}
      </span>
    </div>

    <div role="cell" className="min-w-0 px-3 text-center">
      <PaymentStatusBadge status={sale.status} />
    </div>
  </div>
);

export default RecentSalesRow;
