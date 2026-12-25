"use client";

import { useState } from "react";
import Button from "@/app/components/ui/Button";
import Modal from "@/app/components/ui/Modal";
import { ApiError } from "@/app/lib/api/client";
import { captureText, confirmTextDraft, type TextDraft } from "@/app/lib/api/imports";

type TextNoteModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated?: () => void;
};

const TextNoteModal = ({ open, onOpenChange, onCreated }: TextNoteModalProps) => {
  const [text, setText] = useState("");
  const [draft, setDraft] = useState<TextDraft | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reset = () => {
    setText("");
    setDraft(null);
    setError(null);
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) reset();
    onOpenChange(next);
  };

  const parse = async () => {
    if (!text.trim()) {
      setError("Type a sentence first.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      setDraft(await captureText(text.trim()));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not read that note.");
    } finally {
      setSaving(false);
    }
  };

  const confirm = async () => {
    if (!draft?.complete) {
      setError("Add the missing details before saving.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await confirmTextDraft(draft.transaction);
      handleOpenChange(false);
      onCreated?.();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not save that record.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onOpenChange={handleOpenChange}
      title="Type a note"
      description="KASU reads the sentence and shows a draft. Nothing is saved until you confirm."
      footer={
        <div className="flex w-full justify-end gap-2">
          <Button size="sm" variant="secondary" onClick={() => void parse()} isDisabled={saving}>
            {saving && !draft ? "Reading…" : "Read note"}
          </Button>
          <Button
            size="sm"
            variant="primary"
            onClick={() => void confirm()}
            isDisabled={saving || !draft?.complete}
          >
            {saving && draft ? "Saving…" : "Save record"}
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-3">
        <label className="body-xsmall-medium text-black" htmlFor="text-note">
          Sentence
        </label>
        <textarea
          id="text-note"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="sold 2 bags of rice for 160000"
          className="min-h-[96px] w-full rounded-lg border border-[#e7e7e7] px-3 py-2 body-small-regular text-black outline-none focus:border-blue-500"
        />
        {draft ? (
          <div className="rounded-lg bg-[#F9F9F9] p-3">
            {Object.entries(draft.fields).map(([name, field]) => (
              <p key={name} className="body-xsmall-regular text-grey-400">
                {name.replaceAll("_", " ")}: {field.value ?? "missing"}
              </p>
            ))}
            {draft.missing.length > 0 ? (
              <p className="mt-2 body-xsmall-regular text-red-600">
                Missing: {draft.missing.join(", ")}
              </p>
            ) : null}
          </div>
        ) : null}
        {error ? (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    </Modal>
  );
};

export default TextNoteModal;
