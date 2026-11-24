import type { PaymentStatus } from "./recentSales.data";

const STATUS_STYLES: Record<PaymentStatus, string> = {
  paid: "bg-[rgba(15,151,61,0.11)] text-green-500",
  credit: "bg-yellow-50 text-yellow-600",
};

const STATUS_LABELS: Record<PaymentStatus, string> = {
  paid: "Paid in full",
  credit: "Credit",
};

interface PaymentStatusBadgeProps {
  status: PaymentStatus;
}

const PaymentStatusBadge = ({ status }: PaymentStatusBadgeProps) => (
  <span
    className={`inline-flex h-7 w-[70px] items-center justify-center rounded-lg px-2 text-center body-xxsmall-medium ${STATUS_STYLES[status]}`}
  >
    {STATUS_LABELS[status]}
  </span>
);

export default PaymentStatusBadge;
