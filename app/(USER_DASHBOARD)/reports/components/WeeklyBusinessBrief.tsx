import BriefHighlight from "./BriefHighlight";
import BriefRecommendation from "./BriefRecommendation";
import { weeklyBriefHighlights } from "./weeklyBrief.data";

const WeeklyBusinessBrief = () => (
  <section
    aria-labelledby="weekly-business-brief-heading"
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

    <div className="flex w-full flex-col gap-3.75">
      {weeklyBriefHighlights.map((highlight) => (
        <BriefHighlight key={highlight} text={highlight} />
      ))}
    </div>

    <BriefRecommendation />
  </section>
);

export default WeeklyBusinessBrief;
