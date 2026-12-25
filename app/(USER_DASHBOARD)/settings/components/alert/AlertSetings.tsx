"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import Button from "@/app/components/ui/Button";
import TextField from "@/app/components/ui/Textfield";
import { resolveBusinessId } from "@/app/lib/api/businesses";
import { authEnabled } from "@/app/lib/api/config";
import {
  getAlertSettings,
  updateAlertSettings,
  type AlertSettings,
} from "@/app/lib/api/settings";

const DEFAULT_THRESHOLDS: AlertSettings = {
  low_stock_days: 16,
  spending_increase_pct: 25,
  personal_use_pct: 80,
};

const thresholds = [
  {
    id: "low-stock-days",
    label: "Warn when a product has fewer than",
    unit: "days of stock",
    key: "low_stock_days",
  },
  {
    id: "spending-increase",
    label: "Flag a spending category up more than",
    unit: "% vs last period",
    key: "spending_increase_pct",
  },
  {
    id: "personal-use",
    label: "Warn when personal use passes",
    unit: "% of profit",
    key: "personal_use_pct",
  },
] as const;

function ChevronDownIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-[#121212]"
      aria-hidden="true"
    >
      <path
        d="M4.5 8.5L12 15.5L19.5 8.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const AlertSetings = () => {
  const router = useRouter();
  const [values, setValues] = useState({
    low_stock_days: String(DEFAULT_THRESHOLDS.low_stock_days),
    spending_increase_pct: String(DEFAULT_THRESHOLDS.spending_increase_pct),
    personal_use_pct: String(DEFAULT_THRESHOLDS.personal_use_pct),
  });
  const [loading, setLoading] = useState(authEnabled());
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
        const settings = await getAlertSettings();
        if (cancelled) return;
        setValues({
          low_stock_days: String(settings.low_stock_days),
          spending_increase_pct: String(settings.spending_increase_pct),
          personal_use_pct: String(settings.personal_use_pct),
        });
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not load alert settings");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);

  const save = async (next: AlertSettings, success: string) => {
    setSaving(true);
    setMessage(null);
    setError(null);
    try {
      const saved = await updateAlertSettings(next);
      setValues({
        low_stock_days: String(saved.low_stock_days),
        spending_increase_pct: String(saved.spending_increase_pct),
        personal_use_pct: String(saved.personal_use_pct),
      });
      setMessage(success);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save alert settings");
    } finally {
      setSaving(false);
    }
  };

  const onSave = () => {
    const parsed = {
      low_stock_days: Number(values.low_stock_days),
      spending_increase_pct: Number(values.spending_increase_pct),
      personal_use_pct: Number(values.personal_use_pct),
    };
    if (
      !Number.isInteger(parsed.low_stock_days) ||
      !Number.isInteger(parsed.spending_increase_pct) ||
      !Number.isInteger(parsed.personal_use_pct)
    ) {
      setError("Enter whole numbers for each threshold.");
      return;
    }
    void save(parsed, "Alert thresholds saved.");
  };

  const restoreDefaults = () => {
    void save(DEFAULT_THRESHOLDS, "Default thresholds restored.");
  };

  return (
    <section className="flex w-full flex-col gap-4 rounded-[10px] border border-[#E7E7E7] bg-white p-6">
      <div className="flex w-full flex-col gap-4">
        <h5 className="text-[20px] leading-7 font-medium tracking-[-0.02em] text-black md:text-[24px] md:leading-8">
          Alert thresholds
        </h5>
        <p className="body-xsmall-regular text-grey-300">
          These control the alerts on your Dashboard, Expenses and Inventory
          screens.
        </p>
      </div>

      <div className="flex w-full flex-col gap-6">
        <div className="flex w-full flex-col gap-4">
          {thresholds.map(({ id, label, unit, key }) => (
            <div
              key={id}
              className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <label
                htmlFor={id}
                className="body-medium-regular text-grey-700"
              >
                {label}
              </label>

              <div className="flex items-center gap-4">
                <div className="w-20">
                  <TextField
                    id={id}
                    type="text"
                    inputMode="decimal"
                    value={values[key]}
                    disabled={loading || saving}
                    onChange={(event) =>
                      setValues((current) => ({
                        ...current,
                        [key]: event.target.value,
                      }))
                    }
                    trailingIcon={<ChevronDownIcon />}
                  />
                </div>
                <span className="body-medium-regular text-black">{unit}</span>
              </div>
            </div>
          ))}
        </div>

        {error ? (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        ) : null}
        {message ? (
          <p className="body-xsmall-regular text-grey-500" role="status">
            {message}
          </p>
        ) : null}

        <div className="flex flex-wrap gap-3">
          <Button
            size="sm"
            variant="primary"
            className="self-start"
            onClick={onSave}
            disabled={loading || saving}
          >
            Save thresholds
          </Button>
          <Button
            size="sm"
            variant="secondary"
            className="self-start text-grey-300"
            onClick={restoreDefaults}
            disabled={loading || saving}
          >
            Restore defaults
          </Button>
        </div>
      </div>
    </section>
  );
};

export default AlertSetings;
