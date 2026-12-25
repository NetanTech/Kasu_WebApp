import { apiRequest } from "./client";
import { resolveBusinessId } from "./businesses";

export type AskPeriod = {
  start: string;
  end: string;
};

export type QuestionAnswer = {
  question: string;
  period: AskPeriod;
  status: "answered" | "not_enough_data";
  intent: string;
  what_happened: string;
  why: string | null;
  evidence: Record<string, unknown>;
  confidence: string | null;
  what_to_do: string | null;
  sources: string[];
};

export async function askQuestion(
  question: string,
  period: AskPeriod,
): Promise<QuestionAnswer> {
  const id = await resolveBusinessId();
  if (!id) throw new Error("No business selected. Finish onboarding first.");
  return apiRequest<QuestionAnswer>(`/v1/businesses/${id}/questions`, {
    method: "POST",
    auth: true,
    body: { question, start: period.start, end: period.end },
  });
}
