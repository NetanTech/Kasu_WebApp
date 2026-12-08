import type { DataState } from "@/app/components/ui/states";

export type BusinessDetailState = DataState;

export type BusinessDetailsStateMap = {
  businessVsPersonal?: BusinessDetailState;
  health?: BusinessDetailState;
  inflation?: BusinessDetailState;
};
