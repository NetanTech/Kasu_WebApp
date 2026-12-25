import Button from "@/app/components/ui/Button";

import { workspaceSummary, type WorkspaceSummaryItem } from "./profile.data";

const WorkspaceSummary = ({
  items = workspaceSummary,
}: {
  items?: WorkspaceSummaryItem[];
}) => (
  <section className="flex w-full min-w-0 flex-col gap-6 rounded-[10px] border border-[#E7E7E7] bg-[#F9F9F9] p-4 sm:p-6">
    <div className="flex w-full flex-col gap-6">
      <h3 className="text-[20px] leading-7 font-medium tracking-[-0.02em] text-black md:text-[24px] md:leading-8">
        Your workspace
      </h3>

      <dl className="flex w-full flex-col gap-6">
        {items.map(({ label, value }) => (
          <div
            key={label}
            className="flex w-full items-center justify-between gap-4"
          >
            <dt className="body-medium-regular text-grey-300">{label}</dt>
            <dd className="body-large-medium text-right text-black">{value}</dd>
          </div>
        ))}
      </dl>
    </div>

    <Button
      size="sm"
      variant="secondary"
      className="self-start px-4 py-1 text-[10px] leading-[18px] md:text-[10px] md:leading-[18px]"
    >
      See plans
    </Button>
  </section>
);

export default WorkspaceSummary;
