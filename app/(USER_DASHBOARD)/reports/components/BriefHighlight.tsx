interface BriefHighlightProps {
  text: string;
}

const BriefHighlight = ({ text }: BriefHighlightProps) => (
  <div className="w-full rounded-lg border border-blue-50 bg-blue-50 p-3">
    <p className="body-medium-regular tracking-[-0.32px] text-grey-500">
      {text}
    </p>
  </div>
);

export default BriefHighlight;
