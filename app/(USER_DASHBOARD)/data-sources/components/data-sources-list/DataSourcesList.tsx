import { ErrorState } from "@/app/components/ui/StatePanel";
import type { DataState } from "@/app/components/ui/states";
import type { ImportDetail } from "@/app/lib/api/imports";
import { Skeleton } from "@/components/ui/skeleton";
import BankAndPosCard from "../BankAndPosCard";
import ExcelCsvUploadCard from "../ExcelCsvUploadCard";
import PhotoReceiptCard from "../PhotoReceiptCard";
import SampleRecordsCard from "../SampleRecordsCard";
import VoiceTextNotesCard from "../VoiceTextNotesCard";
import WhatsappCard from "../WhatsappCard";

type DataSourcesListProps = {
  state?: DataState;
  live?: boolean;
  recordCount?: number;
  onUploaded?: (batch: ImportDetail) => void;
  onTypeNote?: () => void;
};

const DataSourcesList = ({
  state = "default",
  live = false,
  recordCount = 0,
  onUploaded,
  onTypeNote,
}: DataSourcesListProps) => {
  if (state === "loading") {
    return (
      <div aria-hidden className="flex w-full flex-col gap-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="h-32 w-full rounded-xl bg-grey-50" />
        ))}
      </div>
    );
  }

  if (state === "error") {
    return <ErrorState description="We couldn't load your data sources." />;
  }

  return (
    <>
      <ExcelCsvUploadCard live={live} onUploaded={onUploaded} />
      <SampleRecordsCard live={live} recordCount={recordCount} />
      <PhotoReceiptCard />
      <VoiceTextNotesCard live={live} onTypeNote={onTypeNote} />
      <WhatsappCard />
      <BankAndPosCard />
    </>
  );
};

export default DataSourcesList;
