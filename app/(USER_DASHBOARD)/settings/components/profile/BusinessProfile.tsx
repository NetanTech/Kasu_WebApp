"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import { ArrowDown } from "@/app/components/svgs/svg";
import Button from "@/app/components/ui/Button";
import Select from "@/app/components/ui/Select";
import TextField from "@/app/components/ui/Textfield";
import { me } from "@/app/lib/api/auth";
import { fetchPlan } from "@/app/lib/api/billing";
import {
  getBusiness,
  resolveBusinessId,
  updateBusiness,
} from "@/app/lib/api/businesses";
import { authEnabled } from "@/app/lib/api/config";
import { fetchCustomers } from "@/app/lib/api/customers";
import { countTransactions } from "@/app/lib/api/transactions";

import WorkspaceSummary from "./WorkspaceSummary";
import {
  businessTypeChoices,
  businessTypeValue,
  initialBusinessProfile,
  planLabel,
  workspaceSummary,
  type BusinessProfileValues,
  type WorkspaceSummaryItem,
} from "./profile.data";

const emptySummary: WorkspaceSummaryItem[] = [
  { label: "Plan", value: "..." },
  { label: "Sales records", value: "..." },
  { label: "Expense records", value: "..." },
  { label: "Customers", value: "..." },
];

const BusinessProfile = () => {
  const router = useRouter();
  const [values, setValues] =
    useState<BusinessProfileValues>(initialBusinessProfile);
  const [businessId, setBusinessId] = useState<string | null>(null);
  const [sectorOptions, setSectorOptions] = useState(
    businessTypeChoices(null),
  );
  const [summary, setSummary] = useState<WorkspaceSummaryItem[]>(
    authEnabled() ? emptySummary : workspaceSummary,
  );
  const [loading, setLoading] = useState(authEnabled());
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!authEnabled()) return;
    let cancelled = false;

    (async () => {
      try {
        const id = await resolveBusinessId();
        if (!id) {
          router.replace("/onboarding");
          return;
        }
        const [business, user, plan, sales, expenses, personal, withdrawals, customers] =
          await Promise.all([
            getBusiness(id),
            me(),
            fetchPlan(),
            countTransactions("sale"),
            countTransactions("expense"),
            countTransactions("personal_expense"),
            countTransactions("owner_withdrawal"),
            fetchCustomers(),
          ]);
        if (cancelled) return;
        setBusinessId(id);
        setValues({
          businessName: business.name,
          ownerName: user.full_name,
          businessType: businessTypeValue(business.sector),
          phone: user.phone ?? "",
          email: user.email,
        });
        setSectorOptions(businessTypeChoices(business.sector));
        setSummary([
          { label: "Plan", value: planLabel(plan.effective_plan) },
          { label: "Sales records", value: String(sales) },
          {
            label: "Expense records",
            value: String(expenses + personal + withdrawals),
          },
          {
            label: "Customers",
            value: String(customers.summary.active_customers),
          },
        ]);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not load profile");
          setSummary(workspaceSummary);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [router]);

  const updateField = (
    key: keyof BusinessProfileValues,
    value: string,
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = values.businessName.trim();
    if (!name) {
      setError("Business name is required.");
      setSaved(false);
      return;
    }
    if (!authEnabled() || !businessId) {
      setSaved(true);
      return;
    }

    setSaving(true);
    setError(null);
    setSaved(false);
    try {
      const updated = await updateBusiness(businessId, {
        name,
        sector: values.businessType || null,
      });
      setValues((prev) => ({
        ...prev,
        businessName: updated.name,
        businessType: businessTypeValue(updated.sector),
      }));
      setSectorOptions(businessTypeChoices(updated.sector));
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid w-full max-w-[1125px] grid-cols-1 items-start gap-6 lg:grid-cols-2">
      <section className="flex w-full min-w-0 flex-col gap-6 rounded-[10px] border border-[#E7E7E7] bg-white p-4 sm:p-6">
        <h3 className="text-[24px] leading-8 font-medium tracking-[-0.02em] text-black md:text-[28px] md:leading-9">
          Details
        </h3>

        <form
          onSubmit={handleSubmit}
          className="flex w-full flex-col gap-6"
        >
          <div className="flex w-full flex-col gap-1">
            <label
              htmlFor="business-name"
              className="body-small-medium text-grey-200"
            >
              Business name
            </label>
            <TextField
              id="business-name"
              name="businessName"
              autoComplete="organization"
              value={values.businessName}
              disabled={loading}
              onChange={(event: ChangeEvent<HTMLInputElement>) =>
                updateField("businessName", event.target.value)
              }
            />
          </div>

          <div className="flex w-full flex-col gap-1">
            <label
              htmlFor="owner-name"
              className="body-small-medium text-grey-200"
            >
              Owner name
            </label>
            <TextField
              id="owner-name"
              name="ownerName"
              autoComplete="name"
              placeholder="Your name"
              value={values.ownerName}
              disabled
              onChange={(event: ChangeEvent<HTMLInputElement>) =>
                updateField("ownerName", event.target.value)
              }
            />
          </div>

          <div className="flex w-full flex-col gap-1">
            <label
              htmlFor="business-type"
              className="body-small-medium text-grey-200"
            >
              Type of business
            </label>
            <Select
              id="business-type"
              name="businessType"
              options={sectorOptions}
              value={values.businessType}
              onChange={(value: string) =>
                updateField("businessType", value)
              }
              searchable={false}
              chevronIcon={<ArrowDown className="size-5" />}
            />
          </div>

          <div className="flex w-full flex-col gap-1">
            <label
              htmlFor="phone"
              className="body-small-medium text-grey-200"
            >
              Phone
            </label>
            <TextField
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={values.phone}
              disabled
              onChange={(event: ChangeEvent<HTMLInputElement>) =>
                updateField("phone", event.target.value)
              }
            />
          </div>

          <div className="flex w-full flex-col gap-1">
            <label
              htmlFor="email"
              className="body-small-medium text-grey-200"
            >
              Email
            </label>
            <TextField
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              disabled
              onChange={(event: ChangeEvent<HTMLInputElement>) =>
                updateField("email", event.target.value)
              }
            />
          </div>

          <p className="body-xsmall-regular text-grey-300">
            Name, phone, and email come from your account. Saving updates the
            business name and type.
          </p>

          <div className="flex w-full flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-end">
            {error ? (
              <p
                role="alert"
                className="body-xsmall-regular text-red-600 sm:mr-auto"
              >
                {error}
              </p>
            ) : null}
            {saved && !error ? (
              <p
                role="status"
                className="body-xsmall-regular text-green-600 sm:mr-auto"
              >
                Profile saved
              </p>
            ) : null}

            <Button
              type="submit"
              size="lg"
              variant="primary"
              className="w-full sm:w-auto"
              isDisabled={loading || saving}
            >
              {saving ? "Saving..." : "Save profile"}
            </Button>
          </div>
        </form>
      </section>

      <WorkspaceSummary items={summary} />
    </div>
  );
};

export default BusinessProfile;
