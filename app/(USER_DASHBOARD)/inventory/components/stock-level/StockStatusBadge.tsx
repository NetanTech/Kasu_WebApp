export type StockStatus =
  | "slow-moving"
  | "overstocked"
  | "healthy"
  | "out_of_stock"
  | "low"
  | "ok"
  | "slow"
  | "dead"
  | "unknown";

const STATUS_LABELS: Record<StockStatus, string> = {
  "slow-moving": "Slow moving",
  overstocked: "Overstocked",
  healthy: "Healthy",
  out_of_stock: "Out of stock",
  low: "Low",
  ok: "Healthy",
  slow: "Slow moving",
  dead: "Dead stock",
  unknown: "Unknown",
};

const STATUS_STYLES: Record<StockStatus, string> = {
  "slow-moving": "bg-yellow-50 text-yellow-600",
  overstocked: "bg-error-50 text-error-500",
  healthy: "bg-[rgba(15,151,61,0.11)] text-green-500",
  out_of_stock: "bg-error-50 text-error-500",
  low: "bg-yellow-50 text-yellow-600",
  ok: "bg-[rgba(15,151,61,0.11)] text-green-500",
  slow: "bg-yellow-50 text-yellow-600",
  dead: "bg-error-50 text-error-500",
  unknown: "bg-grey-50 text-grey-400",
};

interface StockStatusBadgeProps {
  status: StockStatus;
}

const StockStatusBadge = ({ status }: StockStatusBadgeProps) => (
  <span
    className={`inline-flex h-7 min-w-[92px] items-center justify-center rounded-lg px-3 body-xxsmall-medium whitespace-nowrap ${STATUS_STYLES[status]}`}
  >
    {STATUS_LABELS[status]}
  </span>
);

export default StockStatusBadge;
