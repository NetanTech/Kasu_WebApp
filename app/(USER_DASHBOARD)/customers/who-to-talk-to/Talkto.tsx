import { MessageSquare } from "lucide-react";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import { Skeleton } from "@/components/ui/skeleton";
import type { DataState } from "@/app/components/ui/states";
import { talktocustomers } from "./talkToCustomers.data";
import TalktoHighlight from "./TalktoHighlight";

type TalktoProps = {
  state?: DataState;
};

const Talkto = ({ state = "default" }: TalktoProps) => (
  <div
    aria-busy={state === "loading"}
    className="p-5 bg-white border border-grey-50 rounded-xl flex flex-col gap-5 w-full lg:col-span-3"
  >
    <div className="flex flex-col gap-2">
      <div className="flex flex-col">
        <h2
          id="weekly-business-brief-heading"
          className="body-large-medium text-black"
        >
          Who to talk to
        </h2>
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
        icon={MessageSquare}
        title="Nobody to follow up with"
        description="Customers with unpaid balances or cooling activity will show up here."
      />
    ) : state === "error" ? (
      <ErrorState description="We couldn't load your follow-up list." />
    ) : (
      <div className="flex w-full flex-col gap-3.75">
        {talktocustomers.map((customer) => (
          <TalktoHighlight
            key={customer.text}
            text={customer.text}
            sub={customer.sub}
          />
        ))}
      </div>
    )}
  </div>
);

export default Talkto;
