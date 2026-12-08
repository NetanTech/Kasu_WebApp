import { ListChecks } from "lucide-react";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import type { DataState } from "@/app/components/ui/states";
import { Skeleton } from "@/components/ui/skeleton";
import { cashFlowTodos } from "./whatToDo.data";

type WhatToDoProps = {
  state?: DataState;
};

const WhatToDo = ({ state = "default" }: WhatToDoProps) => {
  return (
    <div
      aria-busy={state === "loading"}
      className="p-6 bg-white border border-grey-50 rounded-xl flex flex-col gap-5 w-full lg:col-span-3"
    >
      <div className="flex flex-col ">
        <p className="body-large-medium text-black">What to do</p>
      </div>

      {state === "loading" ? (
        <div aria-hidden className="flex flex-col gap-4 w-full">
          {Array.from({ length: 2 }).map((_, index) => (
            <Skeleton key={index} className="h-16 w-full rounded-lg bg-grey-50" />
          ))}
        </div>
      ) : state === "empty" ? (
        <EmptyState
          icon={ListChecks}
          title="Nothing needs attention"
          description="Action items appear when cash flow needs a decision."
        />
      ) : state === "error" ? (
        <ErrorState description="We couldn't load your cash flow actions." />
      ) : (
        <div className="flex flex-col gap-4 w-full">
          {cashFlowTodos.map(({ text, sub }, id) => (
            <div
              className="p-4 rounded-lg flex flex-col border border-[#e7e7e7]"
              key={id}
            >
              <p className="body-medium-medium text-black ">{text}</p>
              <p className="text-grey-300 body-xsmall-regular">{sub}</p>
            </div>
          ))}
        </div>
      )}

      {state === "default" ? (
        <p className="text-grey-400 body-xxsmall-regular">
          Cash is estimated from paid sales and recorded spending. Bank balances
          are not connected yet.
        </p>
      ) : null}
    </div>
  );
};

export default WhatToDo;
