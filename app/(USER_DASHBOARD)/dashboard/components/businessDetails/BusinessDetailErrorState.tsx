import { ErrorState } from "@/app/components/ui/StatePanel";

type BusinessDetailErrorStateProps = {
  description: string;
  className?: string;
};

const BusinessDetailErrorState = (props: BusinessDetailErrorStateProps) => (
  <ErrorState {...props} />
);

export default BusinessDetailErrorState;
