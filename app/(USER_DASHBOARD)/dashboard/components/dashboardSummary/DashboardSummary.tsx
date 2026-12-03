import type { ReactNode } from "react";
import type { StatCardState } from "@/app/components/ui/StatCard";
import DashboardStats from "./DashboardStats";

type DashboardSummaryProps = {
  header: ReactNode;
  state?: StatCardState;
};

const DashboardSummary = ({
  header,
  state = "default",
}: DashboardSummaryProps) => {
  return (
    <div className="flex w-full flex-col items-start gap-6">
      {header}
      <DashboardStats state={state} />
    </div>
  );
};

export default DashboardSummary;
