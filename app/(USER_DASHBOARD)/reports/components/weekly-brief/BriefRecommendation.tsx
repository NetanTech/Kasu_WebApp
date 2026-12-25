type BriefRecommendationProps = {
  text: string;
  because?: string;
  label?: string;
};

const BriefRecommendation = ({
  text,
  because,
  label = "Recommendation:",
}: BriefRecommendationProps) => (
  <div className="w-full rounded-lg bg-[#F9F9F9] p-3">
    <p className="text-grey-400">
      <span className="body-xsmall-semibold tracking-[-0.24px]">{label}</span>{" "}
      <span className="body-xsmall-regular tracking-[-0.24px]">{text}</span>
    </p>
    {because ? (
      <p className="body-xsmall-regular mt-1 tracking-[-0.24px] text-grey-300">
        {because}
      </p>
    ) : null}
  </div>
);

export default BriefRecommendation;
