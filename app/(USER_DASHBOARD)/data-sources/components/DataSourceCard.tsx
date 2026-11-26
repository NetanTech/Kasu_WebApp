import type { ReactNode } from "react";

export type DataSourceStatus = "available" | "connected" | "coming-soon";

const STATUS_STYLES: Record<
  DataSourceStatus,
  { label: string; className: string }
> = {
  available: {
    label: "Available",
    className: "border-yellow-500 text-yellow-500",
  },
  connected: {
    label: "Connected",
    className: "border-green-500 text-green-500",
  },
  "coming-soon": {
    label: "Coming soon",
    className: "border-[#E7E7E7] text-grey-300",
  },
};

interface DataSourceCardProps {
  title: string;
  status: DataSourceStatus;
  description: string;
  action?: ReactNode;
}

const DataSourceCard = ({
  title,
  status,
  description,
  action,
}: DataSourceCardProps) => {
  const { label, className } = STATUS_STYLES[status];

  return (
    <section className="flex w-full flex-col gap-2.5 rounded-xl border border-grey-50 bg-white p-6">
      <div className="flex w-full flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <h6 className="heading-6 text-black">{title}</h6>
          <span
            className={`inline-flex h-7 shrink-0 items-center justify-center rounded-lg border bg-white px-4 body-xxsmall-medium ${className}`}
          >
            {label}
          </span>
        </div>
        <p className="body-small-regular text-grey-300">{description}</p>
      </div>

      {action ? <div className="flex items-center gap-2">{action}</div> : null}
    </section>
  );
};

export default DataSourceCard;
