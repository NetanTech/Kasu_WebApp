"use client";

import Button from "@/app/components/ui/Button";
import Modal from "@/app/components/ui/Modal";

import type { PastedTextAttachment } from "./composer.types";
import { formatLineCount } from "./composer.utils";

type PastedTextPreviewProps = {
  attachment?: PastedTextAttachment;
  onOpenChange: (open: boolean) => void;
  onRemove: (id: string) => void;
};

const PastedTextPreview = ({
  attachment,
  onOpenChange,
  onRemove,
}: PastedTextPreviewProps) => (
  <Modal
    open={Boolean(attachment)}
    onOpenChange={onOpenChange}
    title="Pasted text"
    description={attachment ? formatLineCount(attachment.lineCount) : undefined}
    footer={
      attachment ? (
        <div className="flex justify-end">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => {
              onRemove(attachment.id);
              onOpenChange(false);
            }}
          >
            Remove attachment
          </Button>
        </div>
      ) : undefined
    }
  >
    {attachment ? (
      <pre className="m-0 whitespace-pre-wrap break-words font-dm-sans text-sm leading-6 tracking-[-0.02em] text-grey-500 [overflow-wrap:anywhere]">
        {attachment.content}
      </pre>
    ) : null}
  </Modal>
);

export default PastedTextPreview;
