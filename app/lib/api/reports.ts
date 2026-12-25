import { apiRequest } from "./client";
import { resolveBusinessId } from "./businesses";

export type BriefHighlight = {
  text: string;
  metric?: string;
  change_pct?: string | null;
  basis?: string;
  confidence?: string;
};

export type BriefRecommendation = {
  text: string;
  because?: string;
  code?: string;
  basis?: string;
  confidence?: string;
};

export type WeeklyBriefView = {
  currency: string;
  status: "ready" | "insufficient_data";
  period: { start: string; end: string };
  prompt: string | null;
  highlights: BriefHighlight[];
  recommendations: BriefRecommendation[];
};

/** GET /brief for the 7 days ending today. */
export async function fetchWeeklyBrief(): Promise<WeeklyBriefView> {
  const id = await resolveBusinessId();
  if (!id) throw new Error("No business selected. Finish onboarding first.");
  return apiRequest<WeeklyBriefView>(`/v1/businesses/${id}/brief`, { auth: true });
}
