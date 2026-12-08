"use client";

import { Menu } from "@base-ui/react/menu";
import { MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import type { RecommendationAction } from "./recommendationTable.types";

type RecommendationActionsProps = {
  item: Recommendation;
  isDone?: boolean;
  onAction: (action: RecommendationAction, item: Recommendation) => void;
};

const MENU_ITEM_CLASS =
  "flex cursor-pointer items-center rounded-md px-3 py-2 text-sm leading-5 font-medium tracking-[-0.02em] text-grey-500 outline-none transition-colors data-highlighted:bg-[#EFEFFD] data-highlighted:text-blue-500";

const RecommendationActions = ({
  item,
  isDone = false,
  onAction,
}: RecommendationActionsProps) => (
  <Menu.Root>
    <Menu.Trigger
      aria-label={`More actions for ${item.recommendation}`}
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-md text-grey-400 outline-none transition-colors",
        "hover:bg-grey-50 hover:text-black data-popup-open:bg-grey-50 data-popup-open:text-black",
        "focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
      )}
    >
      <MoreHorizontal size={16} aria-hidden />
    </Menu.Trigger>

    <Menu.Portal>
      <Menu.Positioner
        positionMethod="fixed"
        sideOffset={6}
        align="end"
        className="z-[90]"
      >
        <Menu.Popup className="min-w-48 origin-[var(--transform-origin)] overflow-hidden rounded-lg border border-[#E0E2E7] bg-white p-1 shadow-[0_4px_30px_0_rgba(46,45,116,0.10)] outline-none transition-[transform,opacity] duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
          <Menu.Item
            onClick={() => onAction("view", item)}
            className={MENU_ITEM_CLASS}
          >
            View details
          </Menu.Item>

          {isDone ? (
            <Menu.Item
              onClick={() => onAction("reopen", item)}
              className={MENU_ITEM_CLASS}
            >
              Reopen
            </Menu.Item>
          ) : (
            <Menu.Item
              onClick={() => onAction("mark-done", item)}
              className={MENU_ITEM_CLASS}
            >
              Mark as done
            </Menu.Item>
          )}

          <Menu.Separator className="my-1 h-px bg-[#F0F1F3]" />

          <Menu.Item
            onClick={() => onAction("dismiss", item)}
            className={cn(
              MENU_ITEM_CLASS,
              "text-error-600 data-highlighted:bg-error-50 data-highlighted:text-error-600",
            )}
          >
            Dismiss
          </Menu.Item>
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  </Menu.Root>
);

export default RecommendationActions;
