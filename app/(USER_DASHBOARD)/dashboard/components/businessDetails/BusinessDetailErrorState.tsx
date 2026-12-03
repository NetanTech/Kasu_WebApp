import { cn } from "@/lib/utils";

type BusinessDetailErrorStateProps = {
  description: string;
  className?: string;
};

const BusinessDetailErrorState = ({
  description,
  className,
}: BusinessDetailErrorStateProps) => (
  <div
    role="alert"
    className={cn(
      "flex min-h-52 flex-1 flex-col items-center justify-center gap-2 rounded-lg px-4 py-8 text-center",
      className,
    )}
  >
    <p className="text-2xl leading-none font-semibold text-error-500">--</p>
    <p className="body-xsmall-regular max-w-64 text-grey-400">
      {description}
    </p>
  </div>
);

export default BusinessDetailErrorState;
