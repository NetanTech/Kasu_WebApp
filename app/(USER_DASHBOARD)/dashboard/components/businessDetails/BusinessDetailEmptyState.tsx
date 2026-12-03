import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type BusinessDetailEmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
};

const BusinessDetailEmptyState = ({
  icon: Icon,
  title,
  description,
  className,
}: BusinessDetailEmptyStateProps) => (
  <div
    className={cn(
      "flex min-h-52 flex-1 flex-col items-center justify-center gap-3 rounded-lg px-4 py-8 text-center",
      className,
    )}
  >
    <div className="flex size-10 items-center justify-center rounded-full bg-blue-50 text-blue-500">
      <Icon size={20} strokeWidth={1.8} aria-hidden />
    </div>

    <div className="flex flex-col gap-1">
      <p className="body-small-medium text-black">{title}</p>
      <p className="body-xsmall-regular max-w-64 text-grey-400">
        {description}
      </p>
    </div>
  </div>
);

export default BusinessDetailEmptyState;
