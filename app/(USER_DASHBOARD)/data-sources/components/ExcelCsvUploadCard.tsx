import { Plus } from "lucide-react";
import Button from "@/app/components/ui/Button";
import DataSourceCard from "./DataSourceCard";

const ExcelCsvUploadCard = () => (
  <DataSourceCard
    title="Excel and CSV upload"
    status="available"
    description="Upload a spreadsheet of expenses. KASU finds the columns and asks you to confirm."
    action={
      <Button size="sm" variant="primary" leadingIcon={<Plus />}>
        Upload File
      </Button>
    }
  />
);

export default ExcelCsvUploadCard;
