import React from "react";
import { recommendation } from "../recommendations";
import RestockHighlight from "./RestockHighlight";

const RestockRecommendations = () => {
  return (
    <section
      aria-labelledby="restock-recommendations"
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

      <div className="flex w-full flex-col gap-3.75">
        {recommendation.map((rec, i) => (
          <RestockHighlight key={i} text={rec.text} sub={rec.sub} />
        ))}
      </div>
    </section>
  );
};

export default RestockRecommendations;
