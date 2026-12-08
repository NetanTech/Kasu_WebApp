import type { DataState } from "@/app/components/ui/states";

export type RecommendationTableState = DataState;

export type RecommendationResolution = "done" | "dismissed";

export type RecommendationAction =
  | "view"
  | "mark-done"
  | "dismiss"
  | "reopen";
