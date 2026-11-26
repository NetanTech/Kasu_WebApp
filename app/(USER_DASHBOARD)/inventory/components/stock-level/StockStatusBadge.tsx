export type StockStatus = "slow-moving" | "overstocked" | "healthy";

const STATUS_LABELS: Record<StockStatus, string> = {
  "slow-moving": "Slow moving",
  overstocked: "Overstocked",
  healthy: "Healthy",
};

const STATUS_STYLES: Record<StockStatus, string> = {
  "slow-moving": "bg-yellow-50 text-yellow-600",
  overstocked: "bg-error-50 text-error-500",
  healthy: "bg-[rgba(15,151,61,0.11)] text-green-500",
};

interface StockStatusBadgeProps {
  status: StockStatus;
}

const StockStatusBadge = ({ status }: StockStatusBadgeProps) => (
  <span
    className={`inline-flex h-7 w-[92px] items-center justify-center rounded-lg px-4 body-xxsmall-medium whitespace-nowrap ${STATUS_STYLES[status]}`}
  >
    {STATUS_LABELS[status]}
  </span>
);

export default StockStatusBadge;
