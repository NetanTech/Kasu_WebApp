export type BusinessDetailState = "default" | "empty" | "error" | "loading";

export type BusinessDetailsStateMap = {
  businessVsPersonal?: BusinessDetailState;
  health?: BusinessDetailState;
  inflation?: BusinessDetailState;
};
