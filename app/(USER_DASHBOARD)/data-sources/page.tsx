import { Calendar, ChevronDown } from "@/app/components/svgs/svg";
import ExcelCsvUploadCard from "./components/ExcelCsvUploadCard";
import SampleRecordsCard from "./components/SampleRecordsCard";
import PhotoReceiptCard from "./components/PhotoReceiptCard";
import VoiceTextNotesCard from "./components/VoiceTextNotesCard";
import WhatsappCard from "./components/WhatsappCard";
import BankAndPosCard from "./components/BankAndPosCard";
import DataQualityCard from "./components/DataQualityCard";
import ImportHistoryCard from "./components/ImportHistoryCard";

const Page = () => {
  return (
    <div className="w-full flex flex-col gap-8 items-start">
      <div className="flex w-full flex-col gap-5.5 items-stretch">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center items-start gap-3 justify-between w-full">
          <div className="flex flex-col gap-1.5 items-start">
            <h5 className="text-black font-semibold">Data Sources</h5>
            <p className="body-xsmall-medium text-grey-300">
              Where KASU gets your records.
            </p>
          </div>

          <div className="flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:w-fit lg:gap-6">
            <button className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#e7e7e7] bg-white px-2.5 py-2 body-xsmall-medium text-black lg:w-fit">
              <Calendar className="text-grey-400" />
              This Month (October)
              <ChevronDown className="text-grey-400" />
            </button>
          </div>
        </div>

        <section aria-label="Data sources" className="flex w-full flex-col gap-4">
          <ExcelCsvUploadCard />
          <SampleRecordsCard />
          <PhotoReceiptCard />
          <VoiceTextNotesCard />
          <WhatsappCard />
          <BankAndPosCard />
        </section>
      </div>

      <section
        aria-label="Data quality and import history"
        className="grid w-full grid-cols-1 gap-4 md:grid-cols-2"
      >
        <DataQualityCard />
        <ImportHistoryCard />
      </section>
    </div>
  );
};

export default Page;
