import { PackageCheck } from "lucide-react";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import { Skeleton } from "@/components/ui/skeleton";
import type { DataState } from "@/app/components/ui/states";
import { recommendation } from "./restockRecommendations.data";
import RestockHighlight from "./RestockHighlight";

type RestockNote = {
  text: string;
  sub: string;
};

type RestockRecommendationsProps = {
  state?: DataState;
  /** Live restock notes. When omitted, the card shows the demo notes. */
  items?: RestockNote[];
};

const RestockRecommendations = ({
  state = "default",
  items,
}: RestockRecommendationsProps) => {
  const notes = items ?? recommendation;
  return (
  <section
    aria-labelledby="restock-recommendations"
    aria-busy={state === "loading"}
    className="flex w-full flex-col gap-3.75 rounded-lg border border-[#e7e7e7e7] bg-white p-5"
  >
    <div className="flex flex-col gap-2">
      <div className="flex flex-col">
        <h2
          id="weekly-business-brief-heading"
          className="body-large-medium text-black"
        >
          Restock Recommendations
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
        icon={PackageCheck}
        title="Stock levels look healthy"
        description="Restock suggestions appear when an item is running low or moving slowly."
      />
    ) : state === "error" ? (
      <ErrorState description="We couldn't load restock recommendations." />
    ) : (
      <div className="flex w-full flex-col gap-3.75">
        {notes.map((rec) => (
          <RestockHighlight key={rec.text} text={rec.text} sub={rec.sub} />
        ))}
      </div>
    )}
  </section>
  );
};

export default RestockRecommendations;
