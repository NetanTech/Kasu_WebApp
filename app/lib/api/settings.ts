import { apiRequest } from "./client";
import { resolveBusinessId } from "./businesses";

export type CategoryGroup = "business" | "personal";

export type ExpenseCategory = {
  id: string | null;
  slug: string;
  name: string;
  group: CategoryGroup;
  built_in: boolean;
  in_use: boolean;
};

export type AlertSettings = {
  low_stock_days: number;
  spending_increase_pct: number;
  personal_use_pct: number;
};

async function businessPath(suffix: string): Promise<string> {
  const id = await resolveBusinessId();
  if (!id) throw new Error("No business selected. Finish onboarding first.");
  return `/v1/businesses/${id}${suffix}`;
}

export async function listExpenseCategories(): Promise<ExpenseCategory[]> {
  const path = await businessPath("/expense-categories");
  return apiRequest<ExpenseCategory[]>(path, { auth: true });
}

export async function createExpenseCategory(input: {
  name: string;
  group: CategoryGroup;
}): Promise<ExpenseCategory> {
  const path = await businessPath("/expense-categories");
  return apiRequest<ExpenseCategory>(path, {
    method: "POST",
    auth: true,
    body: input,
  });
}

export async function deleteExpenseCategory(categoryId: string): Promise<void> {
  const path = await businessPath(`/expense-categories/${categoryId}`);
  await apiRequest<null>(path, { method: "DELETE", auth: true });
}

export async function getAlertSettings(): Promise<AlertSettings> {
  const path = await businessPath("/alert-settings");
  return apiRequest<AlertSettings>(path, { auth: true });
}

export async function updateAlertSettings(
  input: AlertSettings,
): Promise<AlertSettings> {
  const path = await businessPath("/alert-settings");
  return apiRequest<AlertSettings>(path, {
    method: "PUT",
    auth: true,
    body: input,
  });
}
