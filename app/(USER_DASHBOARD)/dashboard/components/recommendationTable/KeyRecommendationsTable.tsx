"use client";

import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import RecommendationsTable from "./RecommendationsTable";
import { DEFAULT_RECOMMENDATIONS } from "./recommendations.data";
import type {
  RecommendationAction,
  RecommendationResolution,
  RecommendationTableState,
} from "./recommendationTable.types";
import Link from "next/link";

interface KeyRecommendationsTableProps {
  items?: Recommendation[];
  state?: RecommendationTableState;
  className?: string;
}

export default function KeyRecommendationsTable({
  items = DEFAULT_RECOMMENDATIONS,
  state,
  className,
}: KeyRecommendationsTableProps) {
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [resolutions, setResolutions] = useState<
    Record<string, RecommendationResolution>
  >({});

  const visibleItems = useMemo(
    () => items.filter((item) => resolutions[item.id] !== "dismissed"),
    [items, resolutions],
  );

  const handleAction = (
    action: RecommendationAction,
    item: Recommendation,
  ) => {
    switch (action) {
      case "view":
        setHighlightedId(item.id);
        break;
      case "mark-done":
        setResolutions((current) => ({ ...current, [item.id]: "done" }));
        break;
      case "dismiss":
        setResolutions((current) => ({ ...current, [item.id]: "dismissed" }));
        if (highlightedId === item.id) setHighlightedId(null);
        break;
      case "reopen":
        setResolutions((current) => {
          const next = { ...current };
          delete next[item.id];
          return next;
        });
        break;
    }
  };

  return (
    <section
      aria-labelledby="key-recommendations-title"
      className={cn(
        "flex w-full flex-col items-start rounded-lg border border-[#E7E7E7] bg-white font-['DM_Sans']",
        className,
      )}
    >
      <div className="flex w-full items-center justify-between gap-4 px-5 py-4">
        <h2
          id="key-recommendations-title"
          className="text-base leading-6 font-semibold tracking-[-0.02em] text-black"
        >
          Key recommendations
        </h2>

        <Link
          type="button"
          href='/inventory'
          aria-haspopup="dialog"
          className="group flex shrink-0 items-center gap-1 rounded-sm text-sm leading-5 font-semibold tracking-[-0.02em] text-blue-500 outline-none transition-colors hover:text-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          View all
          <ArrowRight
            size={16}
            aria-hidden
            className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
          />
        </Link>
      </div>

      <div className="w-full pb-3">
        <RecommendationsTable
          items={visibleItems}
          state={state}
          resolutions={resolutions}
          highlightedId={highlightedId}
          onAction={handleAction}
        />
      </div>
    </section>
  );
}
