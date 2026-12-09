"use client";

import Button from "@/app/components/ui/Button";
import { cn } from "@/lib/utils";

type PromptSuggestionsProps = {
  suggestions: readonly string[];
  onSelect: (suggestion: string) => void;
};

const splitSuggestions = (suggestions: readonly string[]) => {
  if (suggestions.length <= 3) return [suggestions];

  return [suggestions.slice(0, 3), suggestions.slice(3)];
};

const PromptSuggestions = ({
  suggestions,
  onSelect,
}: PromptSuggestionsProps) => {
  const rows = splitSuggestions(suggestions);

  if (rows.every((row) => row.length === 0)) return null;

  return (
    <div
      role="group"
      aria-label="Suggested questions"
      className="flex w-full max-w-[761px] flex-col items-center gap-1.5 self-center"
    >
      {rows.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className={cn(
            "md:flex max-w-full hidden gap-1.5 overflow-x-auto pb-0.5",
            rowIndex === 0 ? "w-full" : "w-fit",
          )}
        >
          {row.map((suggestion) => (
            <Button
              key={suggestion}
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => onSelect(suggestion)}
              className="h-auto shrink-0 rounded-lg border-[#E7E7E7] bg-white px-4 py-2 text-sm leading-5 font-medium tracking-[-0.32px] text-grey-400"
            >
              {suggestion}
            </Button>
          ))}
        </div>
      ))}

      <div
        className={cn(
          "flex w-full max-w-full md:hidden gap-1.5 overflow-x-auto pb-0.5",
        )}
      >
        {suggestions.map((suggestion) => (
          <Button
            key={suggestion}
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => onSelect(suggestion)}
            className="h-auto shrink-0 rounded-lg border-[#E7E7E7] bg-white px-4 py-2 text-sm leading-5 font-medium tracking-[-0.32px] text-grey-400"
          >
            {suggestion}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default PromptSuggestions;
