import { cn } from "@/lib/utils";
import type { DashboardPayload } from "@/app/lib/api/dashboard";
import BusinessHealthScore from "./BusinessHealthScore";
import BusinessVsPersonalCard from "./BusinessVsPersonalCard";
import InflationGrowthCard from "./InflationGrowthCard";
import type {
  BusinessDetailState,
  BusinessDetailsStateMap,
} from "./businessDetails.types";

type BusinessDetailsSectionProps = {
  state?: BusinessDetailState;
  states?: BusinessDetailsStateMap;
  data?: DashboardPayload | null;
  className?: string;
};

const BusinessDetailsSection = ({
  state = "default",
  states,
  data,
  className,
}: BusinessDetailsSectionProps) => {
  return (
    <div
      className={cn(
        "grid w-full grid-cols-1 gap-4.75 xl:grid-cols-3",
        className,
      )}
    >
      <BusinessVsPersonalCard
        state={states?.businessVsPersonal ?? state}
        data={data?.business_vs_personal}
      />
      <BusinessHealthScore
        state={states?.health ?? state}
        data={data?.health}
      />
      <InflationGrowthCard
        state={states?.inflation ?? state}
        data={data?.inflation}
      />
    </div>
  );
};

export default BusinessDetailsSection;
