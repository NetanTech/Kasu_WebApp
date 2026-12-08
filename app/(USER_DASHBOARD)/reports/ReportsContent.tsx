"use client";

import { usePreviewState } from "@/app/components/ui/usePreviewState";
import ReportsHeader from "./components/reports-header/ReportsHeader";
import WeeklyBusinessBrief from "./components/weekly-brief/WeeklyBusinessBrief";

type ReportsContentProps = {
  previewStates?: boolean;
};

const ReportsContent = ({ previewStates = false }: ReportsContentProps) => {
  const state = usePreviewState(previewStates);

  return (
    <div className="w-full flex flex-col gap-8 items-start">
      <div className="flex w-full flex-col gap-5.75 items-stretch">
        <ReportsHeader />
      </div>
      <WeeklyBusinessBrief state={state} />
    </div>
  );
};

export default ReportsContent;
