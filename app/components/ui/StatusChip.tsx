import type { HTMLAttributes, ReactNode } from "react";

export type StatusChipType = "successful" | "pending" | "failed" | "neutral";

export interface StatusChipProps extends HTMLAttributes<HTMLSpanElement> {
  type?: StatusChipType;
  icon?: ReactNode;
  children: ReactNode;
}


const VARIANTS: Record<StatusChipType, string> = {
  successful: "bg-green-50 text-green-600",
  pending: "bg-yellow-50 text-yellow-600",
  failed: "bg-error-50 text-error-600",
  neutral: "bg-grey-50 text-grey-800",
};

export function StatusChip({
  type = "neutral",
  icon,
  children,
  className = "",
  ...rest
}: StatusChipProps) {
  return (
    <span
      className={[
        "inline-flex h-6 items-center justify-center gap-1 whitespace-nowrap",
        "rounded-full px-3 py-1 text-center text-sm font-normal leading-5",
        VARIANTS[type],
        className,
      ].join(" ")}
      {...rest}
    >
      {icon}
      {children}
    </span>
  );
}

export default StatusChip;
