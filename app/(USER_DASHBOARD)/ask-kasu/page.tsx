"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/app/components/ui/Button";
import { cn } from "@/lib/utils";
import { resolveBusinessId } from "@/app/lib/api/businesses";
import { authEnabled } from "@/app/lib/api/config";
import { askQuestion, type QuestionAnswer } from "@/app/lib/api/questions";
import ChatComposer from "./components/composer/ChatComposer";
import { localUploadFile } from "./components/composer/demoAdapters";
import type { ChatMessage } from "./components/composer/composer.types";

type TimePeriod = "7d" | "30d" | "60d";

const timePeriods: { value: TimePeriod; label: string; days: number }[] = [
  { value: "7d", label: "7 days", days: 7 },
  { value: "30d", label: "Last 30 days", days: 30 },
  { value: "60d", label: "Last 60 days", days: 60 },
];

type ThreadItem = {
  id: string;
  question: string;
  answer: QuestionAnswer | null;
  error: string | null;
};

function isoDay(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function periodRange(days: number): { start: string; end: string } {
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - (days - 1));
  return { start: isoDay(start), end: isoDay(end) };
}

const Page = () => {
  const router = useRouter();
  const [activePeriod, setActivePeriod] = useState<TimePeriod>("30d");
  const [thread, setThread] = useState<ThreadItem[]>([]);

  const submit = async (message: ChatMessage) => {
    if (!authEnabled()) {
      throw new Error("Sign in to ask KASU about this business.");
    }
    if (message.attachments.length > 0) {
      throw new Error(
        "Ask KASU answers typed questions for now. Remove the attachment and send the question.",
      );
    }
    const question = message.text.trim();
    if (!question) {
      throw new Error("Type a question first.");
    }

    const businessId = await resolveBusinessId();
    if (!businessId) {
      router.replace("/onboarding");
      throw new Error("Finish onboarding before asking a question.");
    }

    const days = timePeriods.find((period) => period.value === activePeriod)?.days ?? 30;
    const id = `${Date.now()}`;
    try {
      const answer = await askQuestion(question, periodRange(days));
      setThread((current) => [...current, { id, question, answer, error: null }]);
    } catch (err) {
      const error = err instanceof Error ? err.message : "Could not answer that question";
      setThread((current) => [...current, { id, question, answer: null, error }]);
      throw err instanceof Error ? err : new Error(error);
    }
  };

  return (
    <div className="flex h-full w-full flex-col items-start gap-8">
      <div className="flex w-full flex-col items-stretch gap-5.75">
        <div className="flex w-full flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-2">
            <h5 className="font-semibold text-black">Ask KASU</h5>
            <p className="text-sm leading-5 tracking-[-0.28px] text-grey-300">
              Answers come from your recorded sales and expenses.
            </p>
          </div>

          <div className="flex w-full items-center gap-2 lg:w-auto">
            {timePeriods.map(({ value, label }) => (
              <Button
                key={value}
                variant="secondary"
                size="sm"
                onClick={() => setActivePeriod(value)}
                className={cn(
                  "px-4 py-2",
                  activePeriod === value &&
                    "border-[#E7E7E7] bg-blue-500 text-grey-50 " +
                      "enabled:hover:border-blue-600 enabled:hover:bg-blue-400 enabled:hover:text-white " +
                      "enabled:active:border-blue-700 enabled:active:bg-blue-700 enabled:active:text-white " +
                      "enabled:focus-visible:border-blue-700 enabled:focus-visible:bg-blue-700 enabled:focus-visible:text-white " +
                      "disabled:border-[#E7E7E7] disabled:bg-blue-500 disabled:text-grey-50",
                )}
              >
                {label}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex w-full flex-1 flex-col gap-4 overflow-y-auto">
        {thread.length === 0 ? (
          <div className="flex-1" />
        ) : (
          thread.map((item) => (
            <article
              key={item.id}
              className="mx-auto flex w-full max-w-[810px] flex-col gap-3"
            >
              <p className="self-end rounded-2xl bg-blue-500 px-4 py-3 text-sm text-white">
                {item.question}
              </p>
              <div className="rounded-2xl border border-[#E7E7E7] bg-white px-4 py-3">
                {item.error ? (
                  <p className="text-sm text-red-600" role="alert">
                    {item.error}
                  </p>
                ) : item.answer ? (
                  <div className="flex flex-col gap-2">
                    <p className="text-sm leading-5 text-black">{item.answer.what_happened}</p>
                    {item.answer.why ? (
                      <p className="text-sm leading-5 text-grey-500">{item.answer.why}</p>
                    ) : null}
                    {item.answer.what_to_do ? (
                      <p className="text-sm leading-5 text-grey-700">{item.answer.what_to_do}</p>
                    ) : null}
                    <p className="text-xs text-grey-400">
                      {item.answer.period.start} to {item.answer.period.end}
                      {item.answer.confidence ? ` · ${item.answer.confidence} confidence` : ""}
                    </p>
                  </div>
                ) : null}
              </div>
            </article>
          ))
        )}
      </div>

      <ChatComposer onSubmit={submit} uploadFile={localUploadFile} />
    </div>
  );
};

export default Page;
