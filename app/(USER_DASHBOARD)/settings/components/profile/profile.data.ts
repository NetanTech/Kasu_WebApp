import type { SelectOption } from "@/app/components/ui/Select";

export type BusinessProfileValues = {
  businessName: string;
  ownerName: string;
  businessType: string;
  phone: string;
  email: string;
};

export const initialBusinessProfile: BusinessProfileValues = {
  businessName: "",
  ownerName: "",
  businessType: "",
  phone: "",
  email: "",
};

export const businessTypeOptions: SelectOption[] = [
  { value: "food-wholesale", label: "Food wholesale" },
  { value: "retail", label: "Retail" },
  { value: "wholesale", label: "Wholesale" },
  { value: "services", label: "Services" },
  { value: "manufacturing", label: "Manufacturing" },
  { value: "agriculture", label: "Agriculture" },
  { value: "other", label: "Other" },
];

export function businessTypeValue(sector: string | null): string {
  if (!sector) return "";
  const trimmed = sector.trim();
  const byValue = businessTypeOptions.find(
    (option) => option.value === trimmed.toLowerCase(),
  );
  if (byValue) return byValue.value;
  const byLabel = businessTypeOptions.find(
    (option) => option.label.toLowerCase() === trimmed.toLowerCase(),
  );
  return byLabel?.value ?? trimmed;
}

export function businessTypeChoices(sector: string | null): SelectOption[] {
  const value = businessTypeValue(sector);
  if (!value || businessTypeOptions.some((option) => option.value === value)) {
    return businessTypeOptions;
  }
  return [{ value, label: value }, ...businessTypeOptions];
}

export type WorkspaceSummaryItem = {
  label: string;
  value: string;
};

export const workspaceSummary: WorkspaceSummaryItem[] = [
  { label: "Plan", value: "Free" },
  { label: "Sales records", value: "0" },
  { label: "Expense records", value: "0" },
  { label: "Customers", value: "0" },
];

export function planLabel(plan: string): string {
  if (!plan) return "Free";
  return plan.charAt(0).toUpperCase() + plan.slice(1);
}
