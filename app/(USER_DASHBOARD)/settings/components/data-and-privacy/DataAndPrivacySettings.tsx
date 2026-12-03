import Button from "@/app/components/ui/Button";

const privacyDetails = [
  { label: "Where records live", value: "This demo only" },
  { label: "Corrections", value: "Logged, never overwritten" },
  { label: "Connected institutions", value: "None" },
];

const DataAndPrivacySettings = () => {
  return (
    <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2">
      <section
        aria-labelledby="export-records-heading"
        className="flex w-full flex-col gap-6 rounded-[10px] border border-[#E7E7E7] bg-white p-6"
      >
        <div className="flex w-full flex-col gap-4">
          <h2 id="export-records-heading" className="heading-6 text-black">
            Export your records
          </h2>
          <p className="body-xsmall-regular text-grey-300">
            Copy your records as CSV to open in Excel or Google Sheets.
          </p>

          <div className="flex w-full flex-wrap gap-2">
            <span className="body-medium-regular rounded-lg border border-[#E7E7E7] bg-white px-3 py-2 text-grey-700">
              Sales (333)
            </span>
            <span className="body-medium-regular rounded-lg border border-[#E7E7E7] bg-white px-3 py-2 text-grey-700">
              Expenses (186)
            </span>
          </div>
        </div>

        <div className="flex w-full flex-col gap-4">
          <h2 id="audit-history-heading" className="heading-6 text-black">
            Audit history
          </h2>
          <p className="body-xsmall-regular text-grey-300">
            No edits yet. Every correction you make will be listed here.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="privacy-heading"
        className="flex w-full flex-col gap-4 rounded-[10px] border border-[#E7E7E7] bg-white p-6"
      >
        <div className="flex w-full flex-col gap-8">
          <div className="flex w-full flex-col gap-6">
            <h2
              id="privacy-heading"
              className="text-[20px] leading-7 font-medium tracking-[-0.02em] text-black md:text-[24px] md:leading-8"
            >
              Privacy
            </h2>

            <div className="flex w-full flex-col gap-6">
              {privacyDetails.map(({ label, value }) => (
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

          <p className="body-xxsmall-regular text-grey-400">
            KASU will ask for your clear consent before sharing anything with a
            lender or partner.
          </p>
        </div>

        <Button
          size="sm"
          variant="secondary"
          className="self-start text-grey-300"
        >
          Reset demo data
        </Button>
      </section>
    </div>
  );
};

export default DataAndPrivacySettings;
