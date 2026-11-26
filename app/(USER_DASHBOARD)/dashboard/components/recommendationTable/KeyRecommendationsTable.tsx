import Link from "next/link";
import TableHeader from "./TableHeader";
import TableRow from "./TableRow";

const DEFAULT_ITEMS: Recommendation[] = [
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

interface KeyRecommendationsTableProps {
  items?: Recommendation[];
  viewAllHref?: string;
  onMenuClick?: (item: Recommendation) => void;
}

export default function KeyRecommendationsTable({
  items = DEFAULT_ITEMS,
  viewAllHref = "#",
  onMenuClick,
}: KeyRecommendationsTableProps) {
  return (
    <section
      aria-labelledby="key-recommendations-title"
      className="flex w-full  flex-col items-start overflow-hidden rounded-lg border border-[#E7E7E7] bg-white font-['DM_Sans']"
    >
      {/* Table title */}
      <div className="flex items-center justify-between self-stretch px-5 py-4">
        <h2
          id="key-recommendations-title"
          className="text-base font-semibold leading-6 tracking-[-0.02em] text-black"
        >
          Key recommendations
        </h2>

        <Link
          href={viewAllHref}
          className="flex items-center gap-1 text-sm font-semibold leading-5 tracking-[-0.02em] text-blue-500"
        >
          View all
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3.5 8h9m0 0L9 4.5M12.5 8L9 11.5"
              stroke="#221A76"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>

      <div role="table" aria-label="Key recommendations" className="flex w-full overflow-x-auto flex-col self-stretch">
        <TableHeader />
        {items.map((item) => (
          <div key={item.id} className="flex flex-col self-stretch">
            <div className="h-px shrink-0 self-stretch bg-[#E7E7E7]" />
            <TableRow item={item} onMenuClick={onMenuClick} />
          </div>
        ))}
      </div>
    </section>
  );
}