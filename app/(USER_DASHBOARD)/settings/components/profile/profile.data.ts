import type { SelectOption } from "@/app/components/ui/Select";

export type BusinessProfileValues = {
  businessName: string;
  ownerName: string;
  businessType: string;
  phone: string;
  email: string;
};

export const initialBusinessProfile: BusinessProfileValues = {
  businessName: "John store",
  ownerName: "",
  businessType: "food-wholesale",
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

export const workspaceSummary = [
  { label: "Plan", value: "Free" },
  { label: "Sales records", value: "333" },
  { label: "Expense records", value: "186" },
  { label: "Customers", value: "8" },
];
