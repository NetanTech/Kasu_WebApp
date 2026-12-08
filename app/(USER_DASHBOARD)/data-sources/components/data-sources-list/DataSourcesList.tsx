import { Database } from "lucide-react";
import { EmptyState, ErrorState } from "@/app/components/ui/StatePanel";
import type { DataState } from "@/app/components/ui/states";
import { Skeleton } from "@/components/ui/skeleton";
import BankAndPosCard from "../BankAndPosCard";
import ExcelCsvUploadCard from "../ExcelCsvUploadCard";
import PhotoReceiptCard from "../PhotoReceiptCard";
import SampleRecordsCard from "../SampleRecordsCard";
import VoiceTextNotesCard from "../VoiceTextNotesCard";
import WhatsappCard from "../WhatsappCard";

type DataSourcesListProps = {
  state?: DataState;
};

const DataSourcesList = ({ state = "default" }: DataSourcesListProps) => {
  if (state === "loading") {
    return (
      <div aria-hidden className="flex w-full flex-col gap-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="h-32 w-full rounded-xl bg-grey-50" />
        ))}
      </div>
    );
  }

  if (state === "empty") {
    return (
      <EmptyState
        icon={Database}
        title="No data sources connected"
        description="Upload a file or connect a channel to start bringing records into KASU."
      />
    );
  }

  if (state === "error") {
    return <ErrorState description="We couldn't load your data sources." />;
  }

  return (
    <>
      <ExcelCsvUploadCard />
      <SampleRecordsCard />
      <PhotoReceiptCard />
      <VoiceTextNotesCard />
      <WhatsappCard />
      <BankAndPosCard />
    </>
  );
};

export default DataSourcesList;
