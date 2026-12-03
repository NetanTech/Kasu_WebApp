"use client";

import type { ReactNode } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

type StatValueTooltipProps = {
  children: ReactNode;
  exactValue: string;
  className?: string;
};

const StatValueTooltip = ({
  children,
  exactValue,
  className,
}: StatValueTooltipProps) => {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <span
            tabIndex={0}
            className={cn(
              "cursor-help rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40",
              className,
            )}
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent
        side="top"
        sideOffset={6}
        className="bg-blue-50 font-dm-sans text-sm font-medium text-grey-500 shadow-[0_4px_20px_0_rgba(46,45,116,0.12)] [&>div]:bg-blue-50 [&>div]:fill-blue-50"
      >
        {exactValue}
      </TooltipContent>
    </Tooltip>
  );
};

export default StatValueTooltip;
