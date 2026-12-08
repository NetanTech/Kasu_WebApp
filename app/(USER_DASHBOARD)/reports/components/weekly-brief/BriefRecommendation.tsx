import { weeklyBriefRecommendation } from "./weeklyBrief.data";

const BriefRecommendation = () => (
  <div className="w-full rounded-lg bg-[#F9F9F9] p-3">
    <p className="text-grey-400">
      <span className="body-xsmall-semibold tracking-[-0.24px]">
        {weeklyBriefRecommendation.label}
      </span>{" "}
      <span className="body-xsmall-regular tracking-[-0.24px]">
        {weeklyBriefRecommendation.text}
      </span>
    </p>
  </div>
);

export default BriefRecommendation;
