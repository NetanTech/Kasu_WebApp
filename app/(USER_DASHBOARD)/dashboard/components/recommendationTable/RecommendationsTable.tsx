"use client";

import DataTable, {
  type DataTableColumn,
} from "@/app/components/ui/DataTable";
import StatusChip from "@/app/components/ui/StatusChip";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import RecommendationActions from "./RecommendationActions";
import {
  RecommendationsEmptyState,
  RecommendationsErrorState,
} from "./RecommendationsState";
import { PRIORITY_VARIANT } from "./recommendations.data";
import type {
  RecommendationAction,
  RecommendationResolution,
  RecommendationTableState,
} from "./recommendationTable.types";

type RecommendationsTableProps = {
  items: Recommendation[];
  state?: RecommendationTableState;
  resolutions?: Record<string, RecommendationResolution>;
  highlightedId?: string | null;
  onAction: (action: RecommendationAction, item: Recommendation) => void;
  className?: string;
  minWidth?: number;
};

const ROW_INTERACTION_CLASS =
  "py-2.5 transition-colors duration-150 hover:bg-grey-50 focus-within:bg-grey-50 motion-reduce:transition-none";

const SKELETON_ROWS: Recommendation[] = Array.from({ length: 4 }).map(
  (_, index) => ({
    id: `recommendation-skeleton-${index}`,
    recommendation: "",
    reason: "",
    expectedImpact: "",
    priority: "Medium",
  }),
);

const RecommendationsTable = ({
  items,
  state,
  resolutions = {},
  highlightedId,
  onAction,
  className,
  minWidth = 900,
}: RecommendationsTableProps) => {
  const columns: DataTableColumn<Recommendation>[] = [
    {
      key: "recommendation",
      header: "Recommendation",
      width: "minmax(260px, 1.7fr)",
      render: (item) => (
        <span className="body-xsmall-medium text-black">
          {item.recommendation}
        </span>
      ),
    },
    {
      key: "reason",
      header: "Reason",
      width: "minmax(230px, 1.35fr)",
      render: (item) => (
        <span className="body-xsmall-regular text-grey-400">{item.reason}</span>
      ),
    },
    {
      key: "expectedImpact",
      header: "Expected impact",
      width: "minmax(180px, 1fr)",
      render: (item) => (
        <span className="body-xsmall-regular text-grey-400">
          {item.expectedImpact}
        </span>
      ),
    },
    {
      key: "priority",
      header: "Priority",
      width: "120px",
      render: (item) =>
        resolutions[item.id] === "done" ? (
          <StatusChip type="successful">Done</StatusChip>
        ) : (
          <StatusChip type={PRIORITY_VARIANT[item.priority]}>
            {item.priority}
          </StatusChip>
        ),
    },
    {
      key: "actions",
      header: <span className="sr-only">Actions</span>,
      width: "56px",
      align: "right",
      headerClassName: "flex items-center justify-end",
      cellClassName: "flex items-center justify-end",
      render: (item) => (
        <RecommendationActions
          item={item}
          isDone={resolutions[item.id] === "done"}
          onAction={onAction}
        />
      ),
    },
  ];

  const resolvedState =
    state === "loading" || state === "error" || state === "empty"
      ? state
      : items.length === 0
        ? "empty"
        : "default";

  if (resolvedState === "empty") {
    return (
      <RecommendationsEmptyState
        className={cn("mx-3 sm:mx-5", className)}
      />
    );
  }

  if (resolvedState === "error") {
    return (
      <RecommendationsErrorState
        className={cn("mx-3 sm:mx-5", className)}
      />
    );
  }

  if (resolvedState === "loading") {
    const skeletonColumns = columns.map((column) => ({
      ...column,
      render: () => (
        <Skeleton
          className={cn(
            "h-4 bg-grey-50",
            column.key === "priority"
              ? "w-16"
              : column.key === "actions"
                ? "ml-auto w-6"
                : "w-full max-w-52",
          )}
        />
      ),
    }));

    return (
      <div
        aria-busy="true"
        aria-label="Loading recommendations"
        className="w-full"
      >
        <DataTable
          ariaLabel="Loading recommendations"
          columns={skeletonColumns}
          rows={SKELETON_ROWS}
          getRowKey={(row) => row.id}
          minWidth={minWidth}
          rowGap="gap-1"
          getRowClassName={() => "rounded-lg py-2.5"}
          className={className}
        />
      </div>
    );
  }

  const getRowClassName = (item: Recommendation) => {
    const isHighlighted = item.id === highlightedId;
    const isDone = resolutions[item.id] === "done";

    return cn(
      ROW_INTERACTION_CLASS,
      isDone && !isHighlighted && "bg-green-50/50",
      isHighlighted && "bg-blue-50 ring-1 ring-blue-500/30",
    );
  };

  return (
    <DataTable
      ariaLabel="Key recommendations"
      columns={columns}
      rows={items}
      getRowKey={(item) => item.id}
      minWidth={minWidth}
      rowGap="gap-1"
      getRowClassName={getRowClassName}
      className={className}
    />
  );
};

export default RecommendationsTable;
