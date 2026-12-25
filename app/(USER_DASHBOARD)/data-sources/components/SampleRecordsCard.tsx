import DataSourceCard from "./DataSourceCard";

type SampleRecordsCardProps = {
  live?: boolean;
  recordCount?: number;
};

const SampleRecordsCard = ({ live = false, recordCount = 0 }: SampleRecordsCardProps) => {
  if (!live) {
    return (
      <DataSourceCard
        title="Sample records"
        status="connected"
        description="Demo sales and expenses are loaded so you can explore KASU."
      />
    );
  }

  return (
    <DataSourceCard
      title="Records already in KASU"
      status={recordCount > 0 ? "connected" : "available"}
      description={
        recordCount > 0
          ? `${recordCount} records from the last 90 days are already in this business.`
          : "No records in the last 90 days yet. Upload a file or type a note to get started."
      }
    />
  );
};

export default SampleRecordsCard;
