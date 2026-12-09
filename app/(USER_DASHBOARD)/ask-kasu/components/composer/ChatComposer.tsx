"use client";

import {
  Attachment01Icon,
  Loading03Icon,
  Mic01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  useCallback,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type DragEvent,
  type FormEvent,
  type KeyboardEvent,
} from "react";

import Button from "@/app/components/ui/Button";
import { cn } from "@/lib/utils";

import AttachmentTray from "./AttachmentTray";
import PastedTextPreview from "./PastedTextPreview";
import PromptSuggestions from "./PromptSuggestions";
import type {
  ChatComposerProps,
  ChatMessage,
  PastedTextAttachment,
  SubmittedAttachment,
} from "./composer.types";
import {
  countLines,
  formatLineCount,
  shouldAttachPaste,
} from "./composer.utils";
import { useAttachments } from "./useAttachments";
import { useAutoResizeTextarea } from "./useAutoResizeTextarea";

const DEFAULT_SUGGESTIONS = [
  "How did my business perform?",
  "Which expense increased the most?",
  "Can i afford to hire another worker?",
  "How much of my profit went to personal use?",
  "Which customer are becoming inactive?",
] as const;

const isFileDrag = (event: DragEvent<HTMLElement>) =>
  Array.from(event.dataTransfer.types).includes("Files");

const fallbackSubmit = () =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, 350);
  });

const ChatComposer = ({
  onSubmit,
  uploadFile,
  suggestions = DEFAULT_SUGGESTIONS,
  className,
}: ChatComposerProps) => {
  const [text, setText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState("");
  const [previewId, setPreviewId] = useState<string | null>(null);

  const textareaId = useId();
  const errorId = `${textareaId}-error`;
  const uploadErrorId = `${textareaId}-upload-error`;

  const fileInputRef = useRef<HTMLInputElement>(null);
  const submitLockRef = useRef(false);

  const {
    attachments,
    addFiles,
    addPastedText,
    removeAttachment,
    retryAttachment,
    clearAttachments,
    waitForUploads,
    getCurrentAttachments,
  } = useAttachments({ uploadFile });

  const { textareaRef } = useAutoResizeTextarea(text);

  const hasText = text.trim().length > 0;
  const hasDraftText = text.length > 0;
  const hasUploadError = attachments.some(
    (attachment) =>
      attachment.kind === "file" && attachment.status === "error",
  );
  const hasSubmitContent = attachments.some(
    (attachment) =>
      attachment.kind === "pasted-text" || attachment.status !== "error",
  );
  const canSubmit =
    !isSubmitting && !hasUploadError && (hasText || hasSubmitContent);
  const showSuggestions = !hasDraftText && attachments.length === 0;
  const previewAttachment = attachments.find(
    (attachment): attachment is PastedTextAttachment =>
      attachment.kind === "pasted-text" && attachment.id === previewId,
  );

  const handleFiles = useCallback(
    (files: FileList | File[]) => {
      const fileList = Array.from(files);

      if (fileList.length === 0) return;

      addFiles(fileList);
      setSubmitError(null);
      setStatusMessage(
        fileList.length === 1
          ? `${fileList[0].name} attached`
          : `${fileList.length} files attached`,
      );
    },
    [addFiles],
  );

  const handleFileInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      handleFiles(event.target.files);
    }

    event.target.value = "";
  };

  const handlePaste = (event: ClipboardEvent<HTMLTextAreaElement>) => {
    const pastedText = event.clipboardData.getData("text/plain");

    if (!pastedText || !shouldAttachPaste(pastedText)) return;

    event.preventDefault();
    addPastedText(pastedText);
    setSubmitError(null);
    setStatusMessage(
      `Pasted text attached · ${formatLineCount(countLines(pastedText))}`,
    );
  };

  const handleSuggestionSelect = (suggestion: string) => {
    setText(suggestion);
    setSubmitError(null);

    requestAnimationFrame(() => {
      const textarea = textareaRef.current;

      if (!textarea) return;

      textarea.focus();
      textarea.setSelectionRange(suggestion.length, suggestion.length);
    });
  };

  const handleRemove = useCallback(
    (id: string) => {
      removeAttachment(id);
      setPreviewId((current) => (current === id ? null : current));
      setSubmitError(null);
      setStatusMessage("Attachment removed");
    },
    [removeAttachment],
  );

  const handleRetry = useCallback(
    (id: string) => {
      retryAttachment(id);
      setSubmitError(null);
      setStatusMessage("Retrying attachment");
    },
    [retryAttachment],
  );

  const handleSubmit = useCallback(async () => {
    if (!canSubmit || submitLockRef.current) return;

    submitLockRef.current = true;
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const uploadsSucceeded = await waitForUploads();

      if (!uploadsSucceeded) {
        setSubmitError(
          "One or more attachments failed to upload. Retry or remove them, then try again.",
        );
        return;
      }

      const submittedAttachments: SubmittedAttachment[] = [];

      for (const attachment of getCurrentAttachments()) {
        if (attachment.kind === "pasted-text") {
          submittedAttachments.push({
            kind: "pasted-text",
            content: attachment.content,
            lineCount: attachment.lineCount,
          });
          continue;
        }

        if (attachment.status === "error") continue;

        submittedAttachments.push({
          kind: "file",
          file: attachment.file,
          name: attachment.name,
          mimeType: attachment.mimeType,
          uploadedId: attachment.uploadedId,
        });
      }

      const message: ChatMessage = {
        text: text.trim(),
        attachments: submittedAttachments,
      };

      if (onSubmit) {
        await onSubmit(message);
      } else {
        await fallbackSubmit();
      }

      setText("");
      clearAttachments();
      setPreviewId(null);
      setStatusMessage("Message sent");

      requestAnimationFrame(() => {
        textareaRef.current?.focus();
      });
    } catch (error) {
      setSubmitError(
        error instanceof Error && error.message
          ? error.message
          : "Message could not be sent. Your draft is still here.",
      );
    } finally {
      submitLockRef.current = false;
      setIsSubmitting(false);
    }
  }, [
    canSubmit,
    clearAttachments,
    getCurrentAttachments,
    onSubmit,
    text,
    textareaRef,
    waitForUploads,
  ]);

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void handleSubmit();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== "Enter" || event.shiftKey) return;
    if (event.nativeEvent.isComposing) return;

    event.preventDefault();

    if (canSubmit) {
      void handleSubmit();
    }
  };

  const handleDragEnter = (event: DragEvent<HTMLFormElement>) => {
    if (!isFileDrag(event)) return;

    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragOver = (event: DragEvent<HTMLFormElement>) => {
    if (!isFileDrag(event)) return;

    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
    setIsDragging(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLFormElement>) => {
    const nextTarget = event.relatedTarget as Node | null;

    if (nextTarget && event.currentTarget.contains(nextTarget)) return;

    setIsDragging(false);
  };

  const handleDrop = (event: DragEvent<HTMLFormElement>) => {
    if (!isFileDrag(event)) return;

    event.preventDefault();
    setIsDragging(false);
    handleFiles(event.dataTransfer.files);
  };

  const describedBy =
    [
      submitError ? errorId : null,
      hasUploadError && !submitError ? uploadErrorId : null,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <form
      aria-label="Ask KASU composer"
      aria-busy={isSubmitting}
      onSubmit={handleFormSubmit}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "mx-auto flex w-full max-w-[810px] flex-col gap-4",
        className,
      )}
    >
      {showSuggestions ? (
        <PromptSuggestions
          suggestions={suggestions}
          onSelect={handleSuggestionSelect}
        />
      ) : null}

      {attachments.length > 0 ? (
        <AttachmentTray
          attachments={attachments}
          disabled={isSubmitting}
          onRemove={handleRemove}
          onRetry={handleRetry}
          onPreview={(attachment) => setPreviewId(attachment.id)}
        />
      ) : null}

      <div className="flex w-full items-end gap-2">
        <div
          className={cn(
            "flex min-h-10 min-w-0 flex-1 items-end gap-1 rounded-lg border bg-white px-3 py-[7px] transition-colors",
            isDragging
              ? "border-blue-500 bg-blue-50/40"
              : "border-blue-200 focus-within:border-blue-500",
          )}
        >
          <label htmlFor={textareaId} className="sr-only">
            Ask about your business
          </label>

          <div className="relative min-w-0 flex-1">
            <textarea
              ref={textareaRef}
              id={textareaId}
              value={text}
              rows={1}
              disabled={isSubmitting}
              aria-describedby={describedBy}
              onChange={(event) => {
                setText(event.target.value);
                setSubmitError(null);
              }}
              onPaste={handlePaste}
              onKeyDown={handleKeyDown}
              className="block min-h-6 max-h-[200px] w-full min-w-0 resize-none overflow-y-hidden bg-transparent p-0 font-dm-sans text-base leading-6 tracking-[-0.02em] text-grey-500 transition-all ease duration-300 outline-none disabled:cursor-wait"
            />

            {text.length === 0 ? (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 truncate font-dm-sans text-base leading-6 tracking-[-0.02em] text-grey-200"
              >
                Ask about your business
              </span>
            ) : null}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            disabled={isSubmitting}
            onChange={handleFileInputChange}
            className="hidden"
            tabIndex={-1}
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isSubmitting}
            aria-label="Attach files"
            title="Attach files"
            className="relative flex size-6 shrink-0 items-center justify-center rounded text-grey-300 outline-none transition-colors after:absolute after:-inset-2 after:content-[''] hover:text-blue-500 focus-visible:bg-blue-50 focus-visible:text-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500/40 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <HugeiconsIcon
              icon={Attachment01Icon}
              size={20}
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            disabled
            aria-label="Voice input is not available yet"
            title="Voice input is coming soon"
            className="flex size-6 shrink-0 cursor-not-allowed items-center justify-center rounded text-grey-300 opacity-70"
          >
            <HugeiconsIcon
              icon={Mic01Icon}
              size={20}
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </button>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          isDisabled={!canSubmit}
          aria-busy={isSubmitting}
          className={cn(
            "h-10 min-w-12 shrink-0 px-2 py-0 text-base leading-6 md:px-2",
            isSubmitting &&
              "disabled:cursor-wait disabled:bg-blue-500 disabled:text-white disabled:opacity-100",
          )}
        >
          {isSubmitting ? (
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-flex animate-spin">
                <HugeiconsIcon
                  icon={Loading03Icon}
                  size={16}
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </span>
              <span>Asking</span>
            </span>
          ) : (
            "Ask"
          )}
        </Button>
      </div>

      <div className="sr-only" role="status" aria-live="polite">
        {statusMessage}
      </div>

      {submitError ? (
        <p id={errorId} role="alert" className="text-xs leading-5 text-error-500">
          {submitError}
        </p>
      ) : null}

      {hasUploadError && !submitError ? (
        <p
          id={uploadErrorId}
          role="alert"
          className="text-xs leading-5 text-error-500"
        >
          Retry or remove the failed attachment before sending.
        </p>
      ) : null}

      <PastedTextPreview
        attachment={previewAttachment}
        onOpenChange={(open) => {
          if (!open) setPreviewId(null);
        }}
        onRemove={handleRemove}
      />
    </form>
  );
};

export default ChatComposer;
