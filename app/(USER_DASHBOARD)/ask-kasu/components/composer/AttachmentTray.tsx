"use client";

import type {
  ComposerAttachment,
  PastedTextAttachment,
} from "./composer.types";
import AttachmentPill from "./AttachmentPill";

type AttachmentTrayProps = {
  attachments: ComposerAttachment[];
  disabled?: boolean;
  onRemove: (id: string) => void;
  onRetry: (id: string) => void;
  onPreview: (attachment: PastedTextAttachment) => void;
};

const AttachmentTray = ({
  attachments,
  disabled = false,
  onRemove,
  onRetry,
  onPreview,
}: AttachmentTrayProps) => (
  <div
    role="list"
    aria-label="Attachments"
    className="flex w-full min-w-0 gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
  >
    {attachments.map((attachment) => (
      <div key={attachment.id} role="listitem" className="shrink-0">
        <AttachmentPill
          attachment={attachment}
          disabled={disabled}
          onRemove={onRemove}
          onRetry={onRetry}
          onPreview={onPreview}
        />
      </div>
    ))}
  </div>
);

export default AttachmentTray;
