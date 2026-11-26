import { Card } from "@/app/components/svgs/svg";
import React from "react";

const TalktoHighlight = ({ text, sub }: { text: string; sub: string }) => {
  return (
    <div className="w-full rounded-lg border border-blue-50 bg-blue-50 p-4 flex items-center gap-2">
      <div className="w-7 h-7 rounded-md flex items-center justify-center bg-error-50 text-error-400">
        <Card />
      </div>

      <div className="flex flex-col">
        <p className="body-medium-medium text-grey-500">{text}</p>
        <p className="text-grey-300 body-xsmall-regular">{sub}</p>
      </div>
    </div>
  );
};

export default TalktoHighlight;
