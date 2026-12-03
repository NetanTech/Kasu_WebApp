export type RecommendationTableState =
  | "default"
  | "empty"
  | "error"
  | "loading";

export type RecommendationResolution = "done" | "dismissed";

export type RecommendationAction =
  | "view"
  | "mark-done"
  | "dismiss"
  | "reopen";
