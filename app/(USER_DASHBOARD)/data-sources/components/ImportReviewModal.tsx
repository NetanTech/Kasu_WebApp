"use client";

import { useEffect, useMemo, useState } from "react";
import Button from "@/app/components/ui/Button";
import Modal from "@/app/components/ui/Modal";
import Select from "@/app/components/ui/Select";
import TextField from "@/app/components/ui/Textfield";
import { ApiError } from "@/app/lib/api/client";
import {
  commitImport,
  getImport,
  remapImport,
  updateImportRow,
  type ImportDetail,
  type ImportRow,
} from "@/app/lib/api/imports";

const MAP_FIELDS = [
  { value: "date", label: "Date" },
  { value: "kind", label: "Type" },
  { value: "product", label: "Product" },
  { value: "description", label: "Description" },
  { value: "quantity", label: "Quantity" },
  { value: "amount", label: "Amount" },
  { value: "customer", label: "Customer" },
  { value: "supplier", label: "Supplier" },
  { value: "category", label: "Category" },
] as const;

const KIND_OPTIONS = [
  { value: "sale", label: "Sale" },
  { value: "purchase", label: "Purchase" },
  { value: "expense", label: "Expense" },
  { value: "owner_withdrawal", label: "Personal use" },
];

type ImportReviewModalProps = {
  importId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChanged?: () => void;
};

function cell(value: unknown): string {
  if (value == null || value === "") return "-";
  return String(value);
}

function rowLabel(row: ImportRow): string {
  return (
    cell(row.parsed.product) !== "-"
      ? cell(row.parsed.product)
      : cell(row.parsed.description)
  );
}

const ImportReviewModal = ({
  importId,
  open,
  onOpenChange,
  onChanged,
}: ImportReviewModalProps) => {
  const [batch, setBatch] = useState<ImportDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mapping, setMapping] = useState<Record<string, string>>({});
  const [defaultKind, setDefaultKind] = useState("sale");
  const [edits, setEdits] = useState<Record<string, { amount: string; kind: string; date: string }>>(
    {},
  );

  useEffect(() => {
    if (!open || !importId) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    getImport(importId)
      .then((detail) => {
        if (cancelled) return;
        setBatch(detail);
        const next: Record<string, string> = {};
        for (const field of MAP_FIELDS) {
          const index = detail.column_mapping?.[field.value];
          if (index != null) next[field.value] = String(index);
        }
        setMapping(next);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Could not load this import");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open, importId]);

  const headerOptions = useMemo(() => {
    const headers = batch?.headers ?? [];
    return headers.map((header, index) => ({
      value: String(index),
      label: header == null || header === "" ? `Column ${index + 1}` : String(header),
    }));
  }, [batch]);

  const needsMapping = Boolean(batch?.error) || headerOptions.length === 0;
  const committed = batch?.status === "committed";

  const refresh = async () => {
    if (!importId) return;
    const detail = await getImport(importId);
    setBatch(detail);
    onChanged?.();
  };

  const saveMapping = async () => {
    if (!importId) return;
    const column_mapping: Record<string, number> = {};
    for (const [field, value] of Object.entries(mapping)) {
      if (value !== "") column_mapping[field] = Number(value);
    }
    if (column_mapping.date == null || (column_mapping.amount == null && column_mapping.money_in == null)) {
      setError("Map at least a date column and an amount column.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const detail = await remapImport(importId, {
        column_mapping,
        header_row: batch?.header_row,
        default_kind: defaultKind,
      });
      setBatch(detail);
      onChanged?.();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not save the column mapping.");
    } finally {
      setSaving(false);
    }
  };

  const patchRow = async (
    row: ImportRow,
    input: { changes?: Record<string, unknown>; skip?: boolean; allow_duplicate?: boolean },
  ) => {
    if (!importId) return;
    setSaving(true);
    setError(null);
    try {
      await updateImportRow(importId, row.id, input);
      await refresh();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not update that row.");
    } finally {
      setSaving(false);
    }
  };

  const saveRow = async (row: ImportRow) => {
    const edit = edits[row.id];
    const changes: Record<string, unknown> = {};
    if (edit?.amount) changes.amount = edit.amount;
    if (edit?.kind) changes.kind = edit.kind;
    if (edit?.date) changes.occurred_on = edit.date;
    if (Object.keys(changes).length === 0) {
      setError("Change the date, type, or amount before saving the row.");
      return;
    }
    await patchRow(row, { changes });
  };

  const commit = async () => {
    if (!importId) return;
    setSaving(true);
    setError(null);
    try {
      const detail = await commitImport(importId);
      setBatch(detail);
      onChanged?.();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not commit this import.");
    } finally {
      setSaving(false);
    }
  };

  const stats = batch?.stats ?? {};

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={batch ? batch.filename : "Review import"}
      description={
        committed
          ? "This import is already in the books."
          : "Nothing is saved to the books until you commit. Fix or skip rows that still need a look."
      }
      className="sm:max-w-[760px]"
      footer={
        <div className="flex w-full justify-end gap-2">
          <Button size="sm" variant="secondary" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          {batch && !committed ? (
            <Button size="sm" variant="primary" onClick={() => void commit()} isDisabled={saving || loading}>
              {saving ? "Saving…" : "Commit import"}
            </Button>
          ) : null}
        </div>
      }
    >
      {loading ? <p className="body-small-regular text-grey-300">Loading rows…</p> : null}
      {error ? (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}
      {batch ? (
        <div className="flex flex-col gap-4">
          <p className="body-xsmall-regular text-grey-300">
            {String(stats.total_rows ?? batch.rows.length)} rows. Ready {String(stats.ready ?? 0)}.
            Needs review {String(stats.needs_review ?? 0)}. Duplicates {String(stats.duplicate ?? 0)}.
          </p>

          {needsMapping && !committed ? (
            <div className="flex flex-col gap-3 rounded-lg border border-grey-50 p-3">
              <p className="body-small-medium text-black">Match the columns</p>
              {batch.error ? (
                <p className="body-xsmall-regular text-grey-300">{batch.error}</p>
              ) : null}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {MAP_FIELDS.map((field) => (
                  <Select
                    key={field.value}
                    label={field.label}
                    placeholder="Not in this file"
                    options={headerOptions}
                    value={mapping[field.value] ?? ""}
                    onChange={(value) =>
                      setMapping((prev) => ({ ...prev, [field.value]: value }))
                    }
                  />
                ))}
                <Select
                  label="If a row has no type"
                  options={KIND_OPTIONS}
                  value={defaultKind}
                  onChange={setDefaultKind}
                />
              </div>
              <Button size="sm" variant="secondary" onClick={() => void saveMapping()} isDisabled={saving}>
                Save mapping
              </Button>
            </div>
          ) : null}

          <div className="max-h-[360px] overflow-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="body-xxsmall-medium text-grey-300">
                  <th className="py-2 pr-2">Row</th>
                  <th className="py-2 pr-2">Date</th>
                  <th className="py-2 pr-2">Type</th>
                  <th className="py-2 pr-2">Item</th>
                  <th className="py-2 pr-2">Amount</th>
                  <th className="py-2 pr-2">Status</th>
                  <th className="py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {batch.rows.map((row) => {
                  const editable =
                    !committed &&
                    (row.status === "needs_review" ||
                      row.status === "unresolved" ||
                      row.status === "duplicate");
                  const edit = edits[row.id] ?? {
                    amount: cell(row.parsed.amount) === "-" ? "" : cell(row.parsed.amount),
                    kind: cell(row.parsed.kind) === "-" ? "" : cell(row.parsed.kind),
                    date: cell(row.parsed.occurred_on) === "-" ? "" : cell(row.parsed.occurred_on),
                  };
                  return (
                    <tr key={row.id} className="border-t border-grey-50 align-top">
                      <td className="py-2 pr-2 body-xsmall-regular">{row.row_number}</td>
                      <td className="py-2 pr-2 body-xsmall-regular">{cell(row.parsed.occurred_on)}</td>
                      <td className="py-2 pr-2 body-xsmall-regular">{cell(row.parsed.kind)}</td>
                      <td className="py-2 pr-2 body-xsmall-regular">{rowLabel(row)}</td>
                      <td className="py-2 pr-2 body-xsmall-regular">{cell(row.parsed.amount)}</td>
                      <td className="py-2 pr-2 body-xsmall-regular">
                        {row.status.replace("_", " ")}
                        {row.issues[0] ? (
                          <span className="mt-1 block text-grey-300">{row.issues[0].message}</span>
                        ) : null}
                      </td>
                      <td className="py-2">
                        {editable ? (
                          <div className="flex min-w-[180px] flex-col gap-2">
                            {row.status !== "duplicate" ? (
                              <>
                                <TextField
                                  label="Amount"
                                  value={edit.amount}
                                  onChange={(e) =>
                                    setEdits((prev) => ({
                                      ...prev,
                                      [row.id]: { ...edit, amount: e.target.value },
                                    }))
                                  }
                                />
                                <TextField
                                  label="Date"
                                  value={edit.date}
                                  onChange={(e) =>
                                    setEdits((prev) => ({
                                      ...prev,
                                      [row.id]: { ...edit, date: e.target.value },
                                    }))
                                  }
                                />
                                <Select
                                  label="Type"
                                  options={KIND_OPTIONS}
                                  value={edit.kind}
                                  onChange={(value) =>
                                    setEdits((prev) => ({
                                      ...prev,
                                      [row.id]: { ...edit, kind: value },
                                    }))
                                  }
                                />
                                <Button
                                  size="sm"
                                  variant="secondary"
                                  onClick={() => void saveRow(row)}
                                  isDisabled={saving}
                                >
                                  Save row
                                </Button>
                              </>
                            ) : (
                              <Button
                                size="sm"
                                variant="secondary"
                                onClick={() => void patchRow(row, { allow_duplicate: true })}
                                isDisabled={saving}
                              >
                                Import anyway
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="secondary"
                              onClick={() => void patchRow(row, { skip: true })}
                              isDisabled={saving}
                            >
                              Skip
                            </Button>
                          </div>
                        ) : (
                          <span className="body-xsmall-regular text-grey-300">-</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </Modal>
  );
};

export default ImportReviewModal;
