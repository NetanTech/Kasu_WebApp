import type { ChatMessage, UploadFileHandler } from "./composer.types";

const wait = (milliseconds: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, milliseconds);
  });

const waitWithAbort = (milliseconds: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException("Upload cancelled", "AbortError"));
      return;
    }

    const timer = setTimeout(() => {
      signal.removeEventListener("abort", handleAbort);
      resolve();
    }, milliseconds);

    const handleAbort = () => {
      clearTimeout(timer);
      reject(new DOMException("Upload cancelled", "AbortError"));
    };

    signal.addEventListener("abort", handleAbort, { once: true });
  });

/**
 * Local staging adapter used until a real upload transport is wired in.
 * It intentionally reports `null` progress so the pill shows an
 * indeterminate line instead of pretending to know a percentage.
 */
export const localUploadFile: UploadFileHandler = async (
  file,
  { signal, onProgress },
) => {
  void file;
  onProgress(null);
  await waitWithAbort(700, signal);
};

/** Local submit placeholder used until a real chat endpoint is wired in. */
export const localSubmitMessage = async (message: ChatMessage) => {
  void message;
  await wait(450);
};
