"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { DataState } from "@/app/components/ui/states";
import { usePreviewMode, usePreviewState } from "@/app/components/ui/usePreviewState";
import { resolveBusinessId } from "@/app/lib/api/businesses";
import { authEnabled } from "@/app/lib/api/config";
import {
  fetchDataQuality,
  listImports,
  type DataQualityView,
  type ImportBatch,
  type ImportDetail,
} from "@/app/lib/api/imports";
import DataQualityCard from "./components/DataQualityCard";
import DataSourcesHeader from "./components/data-sources-header/DataSourcesHeader";
import DataSourcesList from "./components/data-sources-list/DataSourcesList";
import ImportHistoryCard from "./components/ImportHistoryCard";
import ImportReviewModal from "./components/ImportReviewModal";
import TextNoteModal from "./components/TextNoteModal";

type DataSourcesContentProps = {
  previewStates?: boolean;
};

const DataSourcesContent = ({
  previewStates = false,
}: DataSourcesContentProps) => {
  const preview = usePreviewState(previewStates);
  const previewMode = usePreviewMode(previewStates);
  const router = useRouter();
  const [liveState, setLiveState] = useState<DataState>(
    authEnabled() ? "loading" : "empty",
  );
  const [history, setHistory] = useState<ImportBatch[]>([]);
  const [quality, setQuality] = useState<DataQualityView | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [reviewId, setReviewId] = useState<string | null>(null);
  const [noteOpen, setNoteOpen] = useState(false);

  const refresh = useCallback(() => setReloadKey((n) => n + 1), []);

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
        const [imports, qualityView] = await Promise.all([
          listImports(),
          fetchDataQuality(),
        ]);
        if (cancelled) return;
        setHistory(imports);
        setQuality(qualityView);
        setLiveState("default");
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Could not load data sources");
        setLiveState("error");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [previewMode, reloadKey, router]);

  const state = previewMode ? preview : liveState;
  const live = !previewMode && authEnabled();

  const onUploaded = (batch: ImportDetail) => {
    setReviewId(batch.id);
    refresh();
  };

  return (
    <div className="w-full flex flex-col gap-8 items-start">
      <div className="flex w-full flex-col gap-5.5 items-stretch">
        <DataSourcesHeader periodLabel={live ? "Last 90 days" : undefined} />

        {error && state === "error" ? (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        ) : null}

        <section
          aria-label="Data sources"
          aria-busy={state === "loading"}
          className="flex w-full flex-col gap-4"
        >
          <DataSourcesList
            state={state}
            live={live}
            recordCount={quality?.unresolved_records.transactions ?? 0}
            onUploaded={onUploaded}
            onTypeNote={() => setNoteOpen(true)}
          />
        </section>
      </div>

      <section
        aria-label="Data quality and import history"
        className="grid w-full grid-cols-1 gap-4 md:grid-cols-2"
      >
        <DataQualityCard
          state={state}
          quality={previewMode ? null : quality}
        />
        <ImportHistoryCard
          state={previewMode ? preview : liveState === "default" && history.length === 0 ? "empty" : state}
          items={previewMode ? undefined : history}
          onOpen={live ? setReviewId : undefined}
        />
      </section>

      <ImportReviewModal
        importId={reviewId}
        open={reviewId != null}
        onOpenChange={(open) => {
          if (!open) setReviewId(null);
        }}
        onChanged={refresh}
      />
      <TextNoteModal
        open={noteOpen}
        onOpenChange={setNoteOpen}
        onCreated={refresh}
      />
    </div>
  );
};

export default DataSourcesContent;
