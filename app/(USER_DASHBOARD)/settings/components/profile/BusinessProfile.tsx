"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";

import { ArrowDown } from "@/app/components/svgs/svg";
import Button from "@/app/components/ui/Button";
import Select from "@/app/components/ui/Select";
import TextField from "@/app/components/ui/Textfield";

import WorkspaceSummary from "./WorkspaceSummary";
import {
  businessTypeOptions,
  initialBusinessProfile,
  type BusinessProfileValues,
} from "./profile.data";

const BusinessProfile = () => {
  const [values, setValues] =
    useState<BusinessProfileValues>(initialBusinessProfile);
  const [saved, setSaved] = useState(false);

  const updateField = (
    key: keyof BusinessProfileValues,
    value: string,
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(true);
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
              options={businessTypeOptions}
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
              onChange={(event: ChangeEvent<HTMLInputElement>) =>
                updateField("email", event.target.value)
              }
            />
          </div>

          <div className="flex w-full flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-end">
            {saved && (
              <p
                role="status"
                className="body-xsmall-regular text-green-600 sm:mr-auto"
              >
                Profile saved
              </p>
            )}

            <Button
              type="submit"
              size="lg"
              variant="primary"
              className="w-full sm:w-auto"
            >
              Save profile
            </Button>
          </div>
        </form>
      </section>

      <WorkspaceSummary />
    </div>
  );
};

export default BusinessProfile;
