export type AttachmentUploadStatus = "uploading" | "ready" | "error";

export type FileAttachment = {
  id: string;
  kind: "file";
  file: File;
  name: string;
  mimeType: string;
  previewUrl?: string;
  status: AttachmentUploadStatus;
  progress: number | null;
  error?: string;
  uploadedId?: string;
};

export type PastedTextAttachment = {
  id: string;
  kind: "pasted-text";
  content: string;
  lineCount: number;
  status: "ready";
};

export type ComposerAttachment = FileAttachment | PastedTextAttachment;

export type UploadFileOptions = {
  /** `null` means the uploader only exposes a loading state. */
  onProgress: (progress: number | null) => void;
  signal: AbortSignal;
};

export type UploadFileHandler = (
  file: File,
  options: UploadFileOptions,
) => Promise<{ id?: string } | void>;

export type SubmittedFileAttachment = {
  kind: "file";
  file: File;
  name: string;
  mimeType: string;
  uploadedId?: string;
};

export type SubmittedPastedTextAttachment = {
  kind: "pasted-text";
  content: string;
  lineCount: number;
};

export type SubmittedAttachment =
  | SubmittedFileAttachment
  | SubmittedPastedTextAttachment;

export type ChatMessage = {
  text: string;
  attachments: SubmittedAttachment[];
};

export type ChatComposerProps = {
  /** Called after all attachments finish staging/uploading. Reject to keep the draft. */
  onSubmit?: (message: ChatMessage) => Promise<void> | void;
  uploadFile?: UploadFileHandler;
  suggestions?: readonly string[];
  className?: string;
};
