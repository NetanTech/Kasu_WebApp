import type { StatusChipType } from "@/app/components/ui/StatusChip";

export const DEFAULT_RECOMMENDATIONS: Recommendation[] = [
  {
    id: "rice-supplier",
    recommendation: "Review rice supplier prices before your next purchase",
    reason: "Rice cost is up 21% while your selling price rose 8%",
    expectedImpact: "About 3 points of margin",
    priority: "High",
  },
  {
    id: "credit-sales",
    recommendation: "Follow up on customers who owe you",
    reason: "₦290,000 is tied up in credit sales",
    expectedImpact: "Could free up to ₦290,000",
    priority: "High",
  },
  {
    id: "transport",
    recommendation: "Check where transport money is going",
    reason: "Transport costs are up 31% this month",
    expectedImpact: "About ₦40,000 a month",
    priority: "Medium",
  },
];

export const PRIORITY_VARIANT: Record<Priority, StatusChipType> = {
  High: "failed",
  Medium: "pending",
  Low: "successful",
};
