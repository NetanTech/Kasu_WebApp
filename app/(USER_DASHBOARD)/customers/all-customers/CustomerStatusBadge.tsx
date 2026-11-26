export type CustomerStatus = "top-customer" | "active";

const STATUS_LABELS: Record<CustomerStatus, string> = {
  "top-customer": "Top customer",
  active: "Active",
};

interface CustomerStatusBadgeProps {
  status: CustomerStatus;
}

const CustomerStatusBadge = ({ status }: CustomerStatusBadgeProps) => (
  <span className="inline-flex h-7 w-[89px] items-center justify-center rounded-lg bg-[rgba(15,151,61,0.11)] px-4 body-xxsmall-medium whitespace-nowrap text-green-500">
    {STATUS_LABELS[status]}
  </span>
);

export default CustomerStatusBadge;
