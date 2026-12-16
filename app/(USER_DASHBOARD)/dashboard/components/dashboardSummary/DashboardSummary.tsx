import type { ReactNode } from "react";
import type { StatCardState } from "@/app/components/ui/StatCard";
import DashboardStats, { type DashboardStatValues } from "./DashboardStats";

type DashboardSummaryProps = {
  header: ReactNode;
  state?: StatCardState;
  values?: DashboardStatValues | null;
};

const DashboardSummary = ({
  header,
  state = "default",
  values = null,
}: DashboardSummaryProps) => {
  return (
    <div className="flex w-full flex-col items-start gap-6">
      {header}
      <DashboardStats state={state} values={values} />
    </div>
  );
};

export default DashboardSummary;
