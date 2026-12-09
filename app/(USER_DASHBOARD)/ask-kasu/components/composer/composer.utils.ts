export const MAX_INLINE_PASTE_CHARS = 1500;
export const MAX_INLINE_PASTE_LINES = 30;
export const MIN_TEXTAREA_HEIGHT = 24;
export const MAX_TEXTAREA_HEIGHT = 200;

let fallbackId = 0;

export const createAttachmentId = () => {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  fallbackId += 1;
  return `kasu-attachment-${Date.now()}-${fallbackId}`;
};

export const normalizeNewlines = (text: string) => text.replace(/\r\n?/g, "\n");

export const countLines = (text: string) => normalizeNewlines(text).split("\n").length;

export const shouldAttachPaste = (text: string) =>
  text.length > MAX_INLINE_PASTE_CHARS ||
  countLines(text) > MAX_INLINE_PASTE_LINES;

export const formatLineCount = (lineCount: number) =>
  `${lineCount} ${lineCount === 1 ? "line" : "lines"}`;

export const pastedTextLabel = (lineCount: number) =>
  `Pasted text · ${formatLineCount(lineCount)}`;

export const clampProgress = (progress: number) =>
  Math.min(100, Math.max(0, progress));

export const isImageFile = (file: File) => file.type.startsWith("image/");
