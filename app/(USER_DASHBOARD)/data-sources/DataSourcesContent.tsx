"use client";

import { usePreviewState } from "@/app/components/ui/usePreviewState";
import DataQualityCard from "./components/DataQualityCard";
import DataSourcesHeader from "./components/data-sources-header/DataSourcesHeader";
import DataSourcesList from "./components/data-sources-list/DataSourcesList";
import ImportHistoryCard from "./components/ImportHistoryCard";

type DataSourcesContentProps = {
  previewStates?: boolean;
};

const DataSourcesContent = ({
  previewStates = false,
}: DataSourcesContentProps) => {
  const state = usePreviewState(previewStates);

  return (
    <div className="w-full flex flex-col gap-8 items-start">
      <div className="flex w-full flex-col gap-5.5 items-stretch">
        <DataSourcesHeader />

        <section
          aria-label="Data sources"
          aria-busy={state === "loading"}
          className="flex w-full flex-col gap-4"
        >
          <DataSourcesList state={state} />
        </section>
      </div>

      <section
        aria-label="Data quality and import history"
        className="grid w-full grid-cols-1 gap-4 md:grid-cols-2"
      >
        <DataQualityCard state={state} />
        <ImportHistoryCard state={state} />
      </section>
    </div>
  );
};

export default DataSourcesContent;
