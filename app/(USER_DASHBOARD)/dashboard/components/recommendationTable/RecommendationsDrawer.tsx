"use client";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import RecommendationsTable from "./RecommendationsTable";
import type {
  RecommendationAction,
  RecommendationResolution,
  RecommendationTableState,
} from "./recommendationTable.types";

type RecommendationsDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: Recommendation[];
  state?: RecommendationTableState;
  resolutions?: Record<string, RecommendationResolution>;
  highlightedId?: string | null;
  onAction: (action: RecommendationAction, item: Recommendation) => void;
};

const RecommendationsDrawer = ({
  open,
  onOpenChange,
  items,
  state,
  resolutions,
  highlightedId,
  onAction,
}: RecommendationsDrawerProps) => {
  const count = items.length;

  const description =
    state === "loading"
      ? "Loading the latest recommendations."
      : state === "error"
        ? "Recommendations could not be loaded."
        : state === "empty" || count === 0
          ? "No active recommendations right now."
          : `${count} recommendation${count === 1 ? "" : "s"} from this month's business data.`;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        style={{ height: "86dvh", maxHeight: "86dvh" }}
        className="gap-0 rounded-t-2xl border-[#E7E7E7] bg-white p-0"
      >
        <header className="shrink-0 border-b border-[#E7E7E7] px-5 py-4 pr-14 sm:px-6">
          <div
            aria-hidden="true"
            className="mx-auto mb-3 h-1 w-10 rounded-full bg-grey-100 sm:hidden"
          />

          <SheetTitle className="heading-6 text-black">
            All recommendations
          </SheetTitle>
          <SheetDescription className="body-xsmall-regular mt-1 text-grey-400">
            {description}
          </SheetDescription>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4 sm:px-5">
          <RecommendationsTable
            items={items}
            state={state}
            resolutions={resolutions}
            highlightedId={highlightedId}
            onAction={onAction}
            minWidth={900}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default RecommendationsDrawer;
