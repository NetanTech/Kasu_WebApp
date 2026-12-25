"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { DataState } from "@/app/components/ui/states";
import { usePreviewMode, usePreviewState } from "@/app/components/ui/usePreviewState";
import { resolveBusinessId } from "@/app/lib/api/businesses";
import { authEnabled } from "@/app/lib/api/config";
import { fetchWeeklyBrief, type WeeklyBriefView } from "@/app/lib/api/reports";
import ReportsHeader from "./components/reports-header/ReportsHeader";
import WeeklyBusinessBrief from "./components/weekly-brief/WeeklyBusinessBrief";

type ReportsContentProps = {
  previewStates?: boolean;
};

function formatPeriod(start: string, end: string): string {
  const from = new Date(`${start}T00:00:00`);
  const to = new Date(`${end}T00:00:00`);
  const opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" };
  return `${from.toLocaleDateString("en-GB", opts)} to ${to.toLocaleDateString("en-GB", opts)}`;
}

const ReportsContent = ({ previewStates = false }: ReportsContentProps) => {
  const preview = usePreviewState(previewStates);
  const previewMode = usePreviewMode(previewStates);
  const router = useRouter();
  const [liveState, setLiveState] = useState<DataState>(
    authEnabled() ? "loading" : "empty",
  );
  const [brief, setBrief] = useState<WeeklyBriefView | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (previewMode || !authEnabled()) return;

    let cancelled = false;

    (async () => {
      setLiveState("loading");
      setError(null);
      try {
        const businessId = await resolveBusinessId();
        if (!businessId) {
          router.replace("/onboarding");
          return;
        }
        const view = await fetchWeeklyBrief();
        if (cancelled) return;
        setBrief(view);
        const hasBrief =
          view.status === "ready" &&
          (view.highlights.length > 0 || view.recommendations.length > 0);
        setLiveState(hasBrief ? "default" : "empty");
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Could not load the weekly brief");
        setLiveState("error");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [previewMode, router]);

  const state = previewMode ? preview : liveState;
  const periodLabel = brief ? formatPeriod(brief.period.start, brief.period.end) : "Last 7 days";

  return (
    <div className="w-full flex flex-col gap-8 items-start">
      <div className="flex w-full flex-col gap-5.75 items-stretch">
        <ReportsHeader periodLabel={previewMode ? undefined : periodLabel} />
      </div>
      {error && state === "error" ? (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}
      <WeeklyBusinessBrief
        state={state}
        highlights={previewMode ? undefined : brief?.highlights.map((item) => item.text)}
        recommendations={previewMode ? undefined : brief?.recommendations}
        emptyDescription={
          previewMode ? undefined : brief?.prompt ?? undefined
        }
      />
    </div>
  );
};

export default ReportsContent;
