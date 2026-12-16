"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import Button from "@/app/components/ui/Button";
import TextField from "@/app/components/ui/Textfield";
import {
  getBusiness,
  resolveBusinessId,
  updateBusiness,
  type Business,
} from "@/app/lib/api/businesses";
import { authEnabled } from "@/app/lib/api/config";

const GeneralSettings = () => {
  const router = useRouter();
  const [business, setBusiness] = useState<Business | null>(null);
  const [openingCash, setOpeningCash] = useState("");
  const [openingAsOf, setOpeningAsOf] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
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
        const b = await getBusiness(id);
        if (cancelled) return;
        setBusiness(b);
        setOpeningCash(b.opening_cash ?? "0.00");
        setOpeningAsOf(b.opening_cash_as_of ?? "");
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not load business");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);

  const onSaveOpening = async () => {
    if (!business) return;
    setSaving(true);
    setMessage(null);
    setError(null);
    try {
      const updated = await updateBusiness(business.id, {
        opening_cash: openingCash.trim() || "0",
        opening_cash_as_of: openingAsOf.trim() || null,
      });
      setBusiness(updated);
      setOpeningCash(updated.opening_cash);
      setOpeningAsOf(updated.opening_cash_as_of ?? "");
      setMessage("Opening cash saved. Cash balance on the dashboard will use this.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save");
    } finally {
      setSaving(false);
    }
  };

  const details = [
    { label: "Business name", value: business?.name ?? "—" },
    {
      label: "Currency",
      value: business?.currency === "NGN" ? "Naira (₦)" : (business?.currency ?? "—"),
    },
    { label: "Your role", value: business?.role ?? "—" },
  ];

  return (
    <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-2">
      <section className="flex w-full flex-col gap-6 rounded-[10px] border border-[#E7E7E7] bg-white p-6">
        <h4 className="font-medium tracking-[-0.02em] text-black">Cash starting point</h4>

        <div className="flex w-full flex-col gap-4">
          <div className="flex w-full flex-col gap-1">
            <label
              htmlFor="opening-cash"
              className="body-small-medium text-grey-200"
            >
              Opening cash (₦)
            </label>
            <TextField
              id="opening-cash"
              type="text"
              inputMode="decimal"
              value={openingCash}
              onChange={(event) => setOpeningCash(event.target.value)}
              aria-describedby="opening-cash-helper"
            />
          </div>

          <div className="flex w-full flex-col gap-1">
            <label
              htmlFor="opening-cash-as-of"
              className="body-small-medium text-grey-200"
            >
              As of date (optional)
            </label>
            <TextField
              id="opening-cash-as-of"
              type="date"
              value={openingAsOf}
              onChange={(event) => setOpeningAsOf(event.target.value)}
            />
          </div>

          <p
            id="opening-cash-helper"
            className="body-xsmall-regular text-grey-200"
          >
            Cash on hand before ledger activity on or after that date. Used for
            cash balance and the profit-to-cash bridge.
          </p>

          {error ? (
            <p className="body-xsmall-regular text-red-600" role="alert">
              {error}
            </p>
          ) : null}
          {message ? (
            <p className="body-xsmall-regular text-green-700">{message}</p>
          ) : null}

          <Button
            size="sm"
            variant="primary"
            className="self-start"
            isDisabled={saving || !business}
            onClick={onSaveOpening}
          >
            {saving ? "Saving…" : "Save opening cash"}
          </Button>
        </div>
      </section>

      <section className="flex w-full flex-col gap-2.5 rounded-[10px] border border-[#E7E7E7] bg-[#F9F9F9] p-6">
        <div className="flex w-full flex-col gap-6">
          <h5 className="text-[20px] leading-7 font-medium tracking-[-0.02em] text-black md:text-[24px] md:leading-8">
            Business
          </h5>

          <div className="flex w-full flex-col gap-6">
            {details.map(({ label, value }) => (
              <div
                key={label}
                className="flex w-full items-center justify-between gap-4"
              >
                <span className="body-medium-regular text-grey-300">
                  {label}
                </span>
                <span className="body-large-medium text-right text-black">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <Button
          size="sm"
          variant="secondary"
          className="self-start text-grey-300"
          onClick={() => router.push("/settings/profile")}
        >
          Edit business profile
        </Button>
      </section>
    </div>
  );
};

export default GeneralSettings;
