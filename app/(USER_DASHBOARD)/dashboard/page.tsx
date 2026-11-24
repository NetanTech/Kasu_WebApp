import { Suspense } from "react";
import { connection } from "next/server";
import { ArrowDown, ArrowUp } from "lucide-react";
import StatCard from "./components/StatCard";
import BusinessVsPersonalCard from "./components/BusinessVsPersonalCard";
import BusinessHealthScore from "./components/BusinessHealthScore";
import InflationGrowthCard from "./components/InflationGrowthCard";
import RevenueAndProfit from "./components/RevenueAndProfit";
import KeyRecommendationsTable from "./components/recommendationTable/KeyRecommendationsTable";

const highConfidenceBadge = (
  <div className="py-0.5 px-2 rounded-full bg-[#0F973D1C]">
    <p className="font-semibold text-[11px] leading-3.25 tracking-[0.06px] text-green-600">
      High conf.
    </p>
  </div>
);

const mediumConfidenceBadge = (
  <div className="py-0.5 px-2 rounded-full bg-grey-50">
    <p className="font-semibold text-[11px] leading-3.25 tracking-[0.06px] text-grey-300">
      Med conf.
    </p>
  </div>
);

const Trend = ({
  direction,
  percentage,
}: {
  direction: "up" | "down";
  percentage: number;
}) => (
  <>
    {direction === "up" ? (
      <ArrowUp size={14} strokeWidth={2} className="text-green-600" aria-hidden />
    ) : (
      <ArrowDown size={14} strokeWidth={2} className="text-error-500" aria-hidden />
    )}
    <p className="text-[12px] leading-4 font-medium text-black">{percentage}%</p>
    <p className="text-grey-400 body-xsmall-regular">vs last month</p>
  </>
);
const getTime = () => {
  const hourNow = new Date().getHours();
  if (hourNow < 12) return "Good Morning";
  if (hourNow < 18) return "Good Afternoon";
  return "Good Evening";
};

const Greeting = async () => {
  await connection();

  return <h5 className="font-medium">{getTime()}, John Doe</h5>;
};

const Page = () => {
  return (
    <div className="w-full flex flex-col gap-8 items-start">
      <div className="flex w-full flex-col gap-5.75 items-stretch">
        <div className="flex w-full flex-col gap-6 items-start">
          {/* Greeting */}
          <div className="flex flex-col gap-2 items-start">
            <Suspense fallback={<h5 className="font-medium">Hello, John Doe</h5>}>
              <Greeting />
            </Suspense>
            <p className="body-xsmall-medium text-grey-300">
              {"Here's how your business is doing this month."}
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 w-full">
            <StatCard
              title="Revenue"
              value="₦4,820,000"
              badge={highConfidenceBadge}
              bottom={<Trend direction="up" percentage={12} />}
            />

            <StatCard
              title="Gross Profit"
              value="₦1,350,000"
              badge={highConfidenceBadge}
              bottom={
                <>
                  <p className="text-[12px] leading-4 font-medium text-black pr-2.25">
                    Margin 28%
                  </p>
                  <p className="font-semibold text-grey-400 text-[12px]">•</p>
                  <p className="text-grey-400 body-xsmall-regular">Target 30%</p>
                </>
              }
            />

            <StatCard
              title="Expenses"
              value="₦900,000"
              badge={highConfidenceBadge}
              bottom={<Trend direction="up" percentage={9} />}
            />

            <StatCard
              title="Est. net profit"
              value="₦450,000"
              badge={mediumConfidenceBadge}
              bottom={<Trend direction="down" percentage={14} />}
            />
          </div>
        </div>
      </div>

      <RevenueAndProfit />

      {/* Business details cards */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4.75 w-full">
        <BusinessVsPersonalCard />
        <BusinessHealthScore />
        <InflationGrowthCard />
      </div>

      {/* Keyrecommendation table */}
      <KeyRecommendationsTable />
    </div>
  );
};

export default Page;
