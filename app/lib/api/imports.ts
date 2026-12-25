import { apiRequest, apiUpload } from "./client";
import { resolveBusinessId } from "./businesses";

export type ImportStatus = "needs_review" | "committed" | "failed";

export type ImportRowStatus =
  | "ready"
  | "needs_review"
  | "duplicate"
  | "skipped"
  | "committed"
  | "unresolved";

export type ImportIssue = {
  field: string;
  message: string;
  blocking: boolean;
};

export type ImportRow = {
  id: string;
  row_number: number;
  raw: unknown[];
  parsed: Record<string, unknown>;
  issues: ImportIssue[];
  confidence: number;
  status: ImportRowStatus;
  transaction_id: string | null;
};

export type ImportBatch = {
  id: string;
  filename: string;
  status: ImportStatus;
  sheet_name: string | null;
  header_row: number | null;
  headers: unknown[] | null;
  column_mapping: Record<string, number> | null;
  stats: Record<string, unknown> | null;
  error: string | null;
  created_at: string;
  committed_at: string | null;
};

export type ImportDetail = ImportBatch & {
  rows: ImportRow[];
};

export type DataQualityView = {
  period: { start: string; end: string };
  unresolved_records: {
    import_rows: number;
    unresolved: number;
    unresolved_rate_pct: string | null;
    import_rows_by_status: Record<string, number>;
    transactions: number;
    provisional: number;
    provisional_rate_pct: string | null;
  };
  critical_field_errors: {
    transactions: number;
    corrected: number;
    error_rate_pct: string | null;
  };
  note: string;
};

export type TextDraft = {
  text: string;
  committed: boolean;
  complete: boolean;
  fields: Record<string, { value: string | null; confidence: number; source: string | null }>;
  missing: string[];
  flagged: string[];
  transaction: Record<string, string>;
};

async function businessPath(suffix: string): Promise<string> {
  const id = await resolveBusinessId();
  if (!id) throw new Error("No business selected. Finish onboarding first.");
  return `/v1/businesses/${id}${suffix}`;
}

export async function listImports(): Promise<ImportBatch[]> {
  const path = await businessPath("/imports");
  return apiRequest<ImportBatch[]>(path, { auth: true });
}

export async function getImport(importId: string): Promise<ImportDetail> {
  const path = await businessPath(`/imports/${importId}`);
  return apiRequest<ImportDetail>(path, { auth: true });
}

export async function uploadImport(
  file: File,
  defaultKind?: string,
): Promise<ImportDetail> {
  const path = await businessPath("/imports");
  const form = new FormData();
  form.append("file", file);
  if (defaultKind) form.append("default_kind", defaultKind);
  return apiUpload<ImportDetail>(path, form);
}

export async function remapImport(
  importId: string,
  input: {
    column_mapping: Record<string, number>;
    header_row?: number | null;
    default_kind?: string;
  },
): Promise<ImportDetail> {
  const path = await businessPath(`/imports/${importId}/mapping`);
  return apiRequest<ImportDetail>(path, {
    method: "PUT",
    auth: true,
    body: input,
  });
}

export async function updateImportRow(
  importId: string,
  rowId: string,
  input: {
    changes?: Record<string, unknown>;
    skip?: boolean;
    allow_duplicate?: boolean;
  },
): Promise<ImportRow> {
  const path = await businessPath(`/imports/${importId}/rows/${rowId}`);
  return apiRequest<ImportRow>(path, {
    method: "PATCH",
    auth: true,
    body: input,
  });
}

export async function commitImport(importId: string): Promise<ImportDetail> {
  const path = await businessPath(`/imports/${importId}/commit`);
  return apiRequest<ImportDetail>(path, {
    method: "POST",
    auth: true,
    body: { keep_unreviewed_as_provisional: true },
  });
}

export async function fetchDataQuality(): Promise<DataQualityView> {
  const path = await businessPath("/analytics/data-quality");
  return apiRequest<DataQualityView>(path, { auth: true });
}

export async function captureText(text: string): Promise<TextDraft> {
  const path = await businessPath("/capture/text");
  return apiRequest<TextDraft>(path, {
    method: "POST",
    auth: true,
    body: { text },
  });
}

export async function confirmTextDraft(
  transaction: Record<string, string>,
): Promise<unknown> {
  const path = await businessPath("/transactions");
  return apiRequest(path, {
    method: "POST",
    auth: true,
    body: {
      ...transaction,
      product_is_new: false,
    },
  });
}
