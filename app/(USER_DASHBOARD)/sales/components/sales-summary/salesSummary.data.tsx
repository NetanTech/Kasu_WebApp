import { ArrowRight, Bag } from "@/app/components/svgs/svg";
import { Cash2 } from "@/app/components/svgs/sidebar";
import type { StatCardItem } from "@/app/components/ui/StatCards";
import { formatPercent } from "@/lib/formatters";

export const salesStats: StatCardItem[] = [
  {
    title: "Total Revenue",
    value: 3_850_000,
    valueFormat: { kind: "currency", compact: true },
    badge: (
      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-grey-50 sm:h-10 sm:w-10">
        <Cash2 className="text-[#070D17]" />
      </div>
    ),
    bottom: (
      <>
        <p className="body-xxsmall-regular rounded-full text-green-500 bg-grey-50 py-0.5 px-2.5">
          +{formatPercent(12)}
        </p>
        <p className="text-[11px] leading-4 text-grey-400 sm:body-xsmall-regular">
          vs. last month
        </p>
      </>
    ),
  },
  {
    title: "NUMBER OF SALES",
    value: 148,
    valueFormat: { kind: "number" },
    badge: (
      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-grey-50 sm:h-10 sm:w-10">
        <Bag className="text-yellow-700" />
      </div>
    ),
    bottom: (
      <>
        <p className="body-xxsmall-regular rounded-full text-grey-400 bg-grey-50 py-0.5 px-2.5">
          +18 more
        </p>
        <p className="text-[11px] leading-4 text-grey-400 sm:body-xsmall-regular">
          than September
        </p>
      </>
    ),
  },
  {
    title: "REVENUE GROWTH",
    value: 12.4,
    valueFormat: { kind: "percent", decimals: 1, prefix: "+" },
    badge: (
      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 sm:h-10 sm:w-10">
        <ArrowRight className="text-blue-700 -rotate-90" />
      </div>
    ),
    bottom: (
      <>
        <div className="flex items-center gap-1 py-0.5 px-2.5 rounded-full bg-blue-50">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
          <p className="text-grey-600 body-xxsmall-regular">
            Steady upward trend
          </p>
        </div>
        <p className="text-[11px] leading-4 text-grey-400 sm:body-xsmall-regular">
          strong demand
        </p>
      </>
    ),
  },
];
