import type { LucideIcon } from "lucide-react";
import { EmptyState } from "@/app/components/ui/StatePanel";

type BusinessDetailEmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
};

const BusinessDetailEmptyState = (props: BusinessDetailEmptyStateProps) => (
  <EmptyState {...props} />
);

export default BusinessDetailEmptyState;
