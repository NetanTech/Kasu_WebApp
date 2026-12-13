import {
  Dollar02Icon,
  Message01Icon,
  Money03Icon,
  PackageIcon,
  TrendingUpIcon,
  UserAdd01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import { cn } from "@/lib/utils";

type Card = {
  icon: IconSvgElement;
  title: string;
  body: string;
  highlighted?: boolean;
};

const cards: Card[] = [
  {
    icon: TrendingUpIcon,
    title: "Profit you can trust",
    body: "Revenue, cost of goods and expenses by product. Anything estimated is labelled as estimated, never passed off as exact.",
  },
  {
    icon: Money03Icon,
    title: "Profit is not cash",
    body: "₦600,000 profit can mean only ₦210,000 in hand when customers still owe you. KASU shows both.",
  },
  {
    icon: UserAdd01Icon,
    title: "Business vs personal",
    body: "See how much cash left the business for personal use, without it distorting your operating profit.",
    highlighted: true,
  },
  {
    icon: PackageIcon,
    title: "Know your stock",
    body: "Days of stock left, slow movers and when to reorder, from your own sales pace.",
  },
  {
    icon: Message01Icon,
    title: "Ask KASU",
    body: "Ask “Why is my cash low when sales are high?” and get an answer backed by your actual records.",
  },
  {
    icon: Dollar02Icon,
    title: "Inflation-aware growth",
    body: "Find out whether your business is really growing once rising prices are taken out",
    highlighted: true,
  },
];

export default function IntelligenceSection() {
  return (
    <section id="intelligence" className="w-full scroll-mt-20 bg-[#F9F9F9]">
      <div className="mx-auto flex w-full max-w-[90rem] flex-col items-center px-[clamp(1.25rem,4.23vw,6rem)] py-[clamp(2.5rem,4.23vw,6rem)]">
        {/* Header */}
        <div className="flex w-full max-w-[49.875rem] flex-col items-center gap-4 text-center">
          <h2 className="text-balance text-[clamp(1.75rem,1.5rem_+_1.11vw,2.5rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-black">
            Numbers are easy. Meaning is hard
          </h2>
          <p className="text-pretty text-[clamp(1rem,0.75rem_+_0.42vw,1.125rem)] leading-[1.555] tracking-[-0.02em] text-grey-400">
            Most software tells you what your numbers are. KASU tells you what
            they mean and what to do next
          </p>
        </div>

        {/* Value props */}
        <ul className="mt-[clamp(2rem,4.23vw,3.8125rem)] grid w-full max-w-[77.8125rem] grid-cols-1 gap-x-4 gap-y-[1.125rem] lg:grid-cols-3">
          {cards.map((card) => (
            <li
              key={card.title}
              className={cn(
                "flex flex-col gap-2 rounded-lg border border-[#E7E7E7] p-[clamp(1rem,0.83rem_+_0.83vw,1.5rem)] lg:min-h-[12.5rem]",
                card.highlighted && "bg-white",
              )}
            >
              <span className="flex size-[clamp(2rem,1.85rem_+_0.83vw,2.5rem)] items-center justify-center rounded bg-blue-50 text-blue-400">
                <HugeiconsIcon
                  icon={card.icon}
                  size={24}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </span>

              <div className="flex flex-col gap-2 pt-2">
                <h3 className="text-[clamp(1rem,0.93rem_+_0.31vw,1.125rem)] leading-[1.555] font-medium tracking-[-0.02em] text-blue-700">
                  {card.title}
                </h3>
                <p className="text-[clamp(0.8125rem,0.78rem_+_0.14vw,0.875rem)] leading-[1.43] tracking-[-0.02em] text-grey-300">
                  {card.body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
