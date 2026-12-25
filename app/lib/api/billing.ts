import { apiRequest } from "./client";
import { resolveBusinessId } from "./businesses";

export type PlanView = {
  plan: string;
  effective_plan: string;
  trial: {
    active: boolean;
    plan: string | null;
    days_left: number;
  };
};

export async function fetchPlan(): Promise<PlanView> {
  const id = await resolveBusinessId();
  if (!id) throw new Error("No business selected. Finish onboarding first.");
  return apiRequest<PlanView>(`/v1/businesses/${id}/plan`, { auth: true });
}
