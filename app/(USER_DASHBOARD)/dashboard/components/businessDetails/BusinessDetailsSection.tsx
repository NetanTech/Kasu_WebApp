import { cn } from "@/lib/utils";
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
  className?: string;
};

const BusinessDetailsSection = ({
  state = "default",
  states,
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
      />
      <BusinessHealthScore state={states?.health ?? state} />
      <InflationGrowthCard state={states?.inflation ?? state} />
    </div>
  );
};

export default BusinessDetailsSection;
