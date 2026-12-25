"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import Button from "@/app/components/ui/Button";
import { ApiError } from "@/app/lib/api/client";
import { uploadImport, type ImportDetail } from "@/app/lib/api/imports";
import DataSourceCard from "./DataSourceCard";

type ExcelCsvUploadCardProps = {
  live?: boolean;
  onUploaded?: (batch: ImportDetail) => void;
};

const ExcelCsvUploadCard = ({ live = false, onUploaded }: ExcelCsvUploadCardProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onFile = async (file: File | undefined) => {
    if (!file || !live) return;
    setUploading(true);
    setError(null);
    try {
      const batch = await uploadImport(file);
      onUploaded?.(batch);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not upload that file.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <DataSourceCard
      title="Excel, CSV and PDF upload"
      status="available"
      description="Upload a spreadsheet or a text PDF. KASU finds the columns and asks you to confirm before anything is saved."
      action={
        <div className="flex flex-col gap-2">
          <input
            ref={inputRef}
            type="file"
            accept=".csv,.xlsx,.xlsm,.pdf,text/csv,application/pdf,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            className="hidden"
            onChange={(e) => void onFile(e.target.files?.[0])}
          />
          <Button
            size="sm"
            variant="primary"
            leadingIcon={<Plus />}
            isDisabled={!live || uploading}
            onClick={() => inputRef.current?.click()}
          >
            {uploading ? "Uploading…" : "Upload File"}
          </Button>
          {error ? (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          ) : null}
        </div>
      }
    />
  );
};

export default ExcelCsvUploadCard;
