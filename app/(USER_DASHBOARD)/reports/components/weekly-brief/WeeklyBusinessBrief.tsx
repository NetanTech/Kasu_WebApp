import { FileText } from "lucide-react";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import type { DataState } from "@/app/components/ui/states";
import { Skeleton } from "@/components/ui/skeleton";
import BriefHighlight from "./BriefHighlight";
import BriefRecommendation from "./BriefRecommendation";
import { weeklyBriefHighlights } from "./weeklyBrief.data";

type WeeklyBusinessBriefProps = {
  state?: DataState;
};

const WeeklyBusinessBrief = ({
  state = "default",
}: WeeklyBusinessBriefProps) => (
  <section
    aria-labelledby="weekly-business-brief-heading"
    aria-busy={state === "loading"}
    className="flex w-full flex-col gap-3.75 rounded-lg border border-[#e7e7e7e7] bg-white p-5"
  >
    <div className="flex flex-col gap-2">
      <div className="flex flex-col">
        <h2
          id="weekly-business-brief-heading"
          className="body-large-medium text-black"
        >
          Weekly business brief
        </h2>
        <p className="text-[12px] leading-4 text-grey-400">
          What you should know this week (last 7 days)
        </p>
      </div>
    </div>

    {state === "loading" ? (
      <div aria-hidden className="flex w-full flex-col gap-3.75">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} className="h-16 w-full rounded-lg bg-grey-50" />
        ))}
      </div>
    ) : state === "empty" ? (
      <EmptyState
        icon={FileText}
        title="No brief this week"
        description="Your weekly summary appears once there are sales and expenses to review."
      />
    ) : state === "error" ? (
      <ErrorState description="We couldn't load your weekly brief." />
    ) : (
      <>
        <div className="flex w-full flex-col gap-3.75">
          {weeklyBriefHighlights.map((highlight) => (
            <BriefHighlight key={highlight} text={highlight} />
          ))}
        </div>

        <BriefRecommendation />
      </>
    )}
  </section>
);

export default WeeklyBusinessBrief;
