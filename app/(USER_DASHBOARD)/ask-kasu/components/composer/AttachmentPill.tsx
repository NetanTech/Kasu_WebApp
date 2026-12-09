"use client";

import {
  AlertCircleIcon,
  Cancel01Icon,
  File02Icon,
  FileArchiveIcon,
  FileTextIcon,
  RefreshIcon,
  TextIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";

import { cn } from "@/lib/utils";

import type {
  ComposerAttachment,
  FileAttachment,
  PastedTextAttachment,
} from "./composer.types";
import { clampProgress, pastedTextLabel } from "./composer.utils";

type AttachmentPillProps = {
  attachment: ComposerAttachment;
  disabled?: boolean;
  onRemove: (id: string) => void;
  onRetry: (id: string) => void;
  onPreview: (attachment: PastedTextAttachment) => void;
};

const getFileIcon = (attachment: FileAttachment) => {
  const name = attachment.name.toLowerCase();

  if (attachment.mimeType === "application/pdf" || name.endsWith(".pdf")) {
    return FileTextIcon;
  }

  if (
    attachment.mimeType.startsWith("text/") ||
    /\.(txt|md|csv|json)$/.test(name)
  ) {
    return FileTextIcon;
  }

  if (/\.(zip|rar|7z|tar|gz)$/.test(name)) {
    return FileArchiveIcon;
  }

  return File02Icon;
};

const AttachmentPill = ({
  attachment,
  disabled = false,
  onRemove,
  onRetry,
  onPreview,
}: AttachmentPillProps) => {
  if (attachment.kind === "pasted-text") {
    const label = pastedTextLabel(attachment.lineCount);

    return (
      <div className="flex h-10 max-w-[min(85vw,20rem)] shrink-0 items-center gap-1 overflow-hidden rounded-lg border border-[#E7E7E7] bg-white pl-2.5 pr-1">
        <button
          type="button"
          onClick={() => onPreview(attachment)}
          aria-label={`Preview ${label}`}
          className="flex min-w-0 flex-1 items-center gap-2 rounded-md text-left outline-none focus-visible:bg-blue-50"
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-500">
            <HugeiconsIcon
              icon={TextIcon}
              size={16}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </span>
          <span className="min-w-0 flex-1 truncate text-xs leading-4 font-medium text-grey-500">
            {label}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onRemove(attachment.id)}
          disabled={disabled}
          aria-label={`Remove ${label}`}
          className="flex size-8 shrink-0 items-center justify-center rounded-md text-grey-300 outline-none transition-colors hover:bg-grey-50 hover:text-grey-500 focus-visible:bg-blue-50 focus-visible:text-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <HugeiconsIcon
            icon={Cancel01Icon}
            size={14}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </button>
      </div>
    );
  }

  const isUploading = attachment.status === "uploading";
  const isError = attachment.status === "error";
  const FileIcon = getFileIcon(attachment);

  return (
    <div
      title={isError ? attachment.error : attachment.name}
      className={cn(
        "relative flex h-10 max-w-[min(85vw,20rem)] shrink-0 items-center gap-2 overflow-hidden rounded-lg border bg-white pl-1.5 pr-1",
        isError
          ? "border-error-200"
          : isUploading
            ? "border-blue-200"
            : "border-[#E7E7E7]",
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2">
        {attachment.previewUrl ? (
          <Image
            src={attachment.previewUrl}
            alt=""
            width={28}
            height={28}
            unoptimized
            className="size-7 shrink-0 rounded-md object-cover"
          />
        ) : (
          <span
            className={cn(
              "flex size-7 shrink-0 items-center justify-center rounded-md",
              isError
                ? "bg-error-50 text-error-500"
                : "bg-grey-50 text-grey-400",
            )}
          >
            <HugeiconsIcon
              icon={isError ? AlertCircleIcon : FileIcon}
              size={16}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </span>
        )}

        <span
          className={cn(
            "min-w-0 flex-1 truncate text-xs leading-4 font-medium",
            isError ? "text-error-500" : "text-grey-500",
          )}
        >
          {attachment.name}
        </span>

        {isError ? (
          <span className="shrink-0 text-[11px] leading-4 font-medium text-error-500">
            Failed
          </span>
        ) : null}
      </div>

      {isError ? (
        <button
          type="button"
          onClick={() => onRetry(attachment.id)}
          disabled={disabled}
          aria-label={`Retry upload for ${attachment.name}`}
          className="flex size-8 shrink-0 items-center justify-center rounded-md text-grey-300 outline-none transition-colors hover:bg-grey-50 hover:text-blue-500 focus-visible:bg-blue-50 focus-visible:text-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <HugeiconsIcon
            icon={RefreshIcon}
            size={14}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </button>
      ) : null}

      <button
        type="button"
        onClick={() => onRemove(attachment.id)}
        disabled={disabled}
        aria-label={`Remove ${attachment.name}`}
        className="flex size-8 shrink-0 items-center justify-center rounded-md text-grey-300 outline-none transition-colors hover:bg-grey-50 hover:text-grey-500 focus-visible:bg-blue-50 focus-visible:text-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <HugeiconsIcon
          icon={Cancel01Icon}
          size={14}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </button>

      {isUploading ? (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden bg-blue-50"
        >
          {typeof attachment.progress === "number" ? (
            <span
              className="block h-full bg-blue-500 transition-[width] duration-200"
              style={{ width: `${clampProgress(attachment.progress)}%` }}
            />
          ) : (
            <span className="block h-full w-full animate-pulse bg-blue-500/70" />
          )}
        </span>
      ) : null}

      {isUploading ? (
        <span className="sr-only">Uploading {attachment.name}</span>
      ) : null}
    </div>
  );
};

export default AttachmentPill;
