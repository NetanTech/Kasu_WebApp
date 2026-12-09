"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type {
  ComposerAttachment,
  FileAttachment,
  PastedTextAttachment,
  UploadFileHandler,
} from "./composer.types";
import {
  countLines,
  createAttachmentId,
  isImageFile,
} from "./composer.utils";

type UseAttachmentsOptions = {
  uploadFile?: UploadFileHandler;
};

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "Upload failed. Try again.";
};

export const useAttachments = ({ uploadFile }: UseAttachmentsOptions) => {
  const [attachments, setAttachments] = useState<ComposerAttachment[]>([]);
  const attachmentsRef = useRef<ComposerAttachment[]>([]);
  const objectUrlsRef = useRef(new Map<string, string>());
  const controllersRef = useRef(new Map<string, AbortController>());
  const pendingUploadsRef = useRef(new Map<string, Promise<boolean>>());
  const uploadFailuresRef = useRef(new Set<string>());
  const isMountedRef = useRef(true);

  useEffect(() => {
    attachmentsRef.current = attachments;
  }, [attachments]);

  useEffect(() => {
    isMountedRef.current = true;
    const controllers = controllersRef.current;
    const pendingUploads = pendingUploadsRef.current;
    const uploadFailures = uploadFailuresRef.current;
    const objectUrls = objectUrlsRef.current;

    return () => {
      isMountedRef.current = false;
      controllers.forEach((controller) => controller.abort());
      controllers.clear();
      pendingUploads.clear();
      uploadFailures.clear();
      objectUrls.forEach((url) => URL.revokeObjectURL(url));
      objectUrls.clear();
    };
  }, []);

  const revokePreviewUrl = useCallback((id: string) => {
    const previewUrl = objectUrlsRef.current.get(id);

    if (!previewUrl) return;

    URL.revokeObjectURL(previewUrl);
    objectUrlsRef.current.delete(id);
  }, []);

  const updateFileAttachment = useCallback(
    (id: string, updater: (attachment: FileAttachment) => FileAttachment) => {
      setAttachments((current) =>
        current.map((attachment) =>
          attachment.id === id && attachment.kind === "file"
            ? updater(attachment)
            : attachment,
        ),
      );
    },
    [],
  );

  const startUpload = useCallback(
    (attachment: FileAttachment) => {
      const { id, file } = attachment;
      const controller = new AbortController();

      controllersRef.current.set(id, controller);
      uploadFailuresRef.current.delete(id);

      const promise = (async () => {
        // Yield once so the pending map is populated before a very fast
        // uploader (or the local-only path) reaches the cleanup block.
        await Promise.resolve();

        try {
          if (!uploadFile) {
            if (
              isMountedRef.current &&
              controllersRef.current.get(id) === controller
            ) {
              updateFileAttachment(id, (current) => ({
                ...current,
                status: "ready",
                progress: 100,
                error: undefined,
              }));
            }

            return true;
          }

          const result = await uploadFile(file, {
            signal: controller.signal,
            onProgress: (progress) => {
              if (!isMountedRef.current) return;
              if (controllersRef.current.get(id) !== controller) return;

              updateFileAttachment(id, (current) => ({
                ...current,
                progress,
              }));
            },
          });

          if (
            isMountedRef.current &&
            controllersRef.current.get(id) === controller
          ) {
            uploadFailuresRef.current.delete(id);
            updateFileAttachment(id, (current) => ({
              ...current,
              status: "ready",
              progress: 100,
              error: undefined,
              uploadedId: result?.id,
            }));
          }

          return true;
        } catch (error) {
          // Removing an attachment aborts its request. That is not a failed
          // upload and should not block a subsequent submission.
          if (controller.signal.aborted) return true;
          if (!isMountedRef.current) return true;
          if (controllersRef.current.get(id) !== controller) return true;

          uploadFailuresRef.current.add(id);
          updateFileAttachment(id, (current) => ({
            ...current,
            status: "error",
            progress: null,
            error: getErrorMessage(error),
          }));

          return false;
        } finally {
          if (controllersRef.current.get(id) === controller) {
            controllersRef.current.delete(id);
            pendingUploadsRef.current.delete(id);
          }
        }
      })();

      pendingUploadsRef.current.set(id, promise);

      return promise;
    },
    [updateFileAttachment, uploadFile],
  );

  const addFiles = useCallback(
    (files: Iterable<File>) => {
      const fileList = Array.from(files);

      if (fileList.length === 0) return;

      const nextAttachments: FileAttachment[] = fileList.map((file) => {
        const id = createAttachmentId();
        let previewUrl: string | undefined;

        if (isImageFile(file)) {
          previewUrl = URL.createObjectURL(file);
          objectUrlsRef.current.set(id, previewUrl);
        }

        return {
          id,
          kind: "file",
          file,
          name: file.name,
          mimeType: file.type,
          previewUrl,
          status: "uploading",
          progress: null,
        };
      });

      setAttachments((current) => [...current, ...nextAttachments]);
      nextAttachments.forEach((attachment) => {
        void startUpload(attachment);
      });
    },
    [startUpload],
  );

  const addPastedText = useCallback((content: string) => {
    const attachment: PastedTextAttachment = {
      id: createAttachmentId(),
      kind: "pasted-text",
      content,
      lineCount: countLines(content),
      status: "ready",
    };

    setAttachments((current) => [...current, attachment]);
  }, []);

  const removeAttachment = useCallback(
    (id: string) => {
      controllersRef.current.get(id)?.abort();
      controllersRef.current.delete(id);
      pendingUploadsRef.current.delete(id);
      uploadFailuresRef.current.delete(id);
      revokePreviewUrl(id);
      setAttachments((current) =>
        current.filter((attachment) => attachment.id !== id),
      );
    },
    [revokePreviewUrl],
  );

  const retryAttachment = useCallback(
    (id: string) => {
      const attachment = attachmentsRef.current.find((item) => item.id === id);

      if (!attachment || attachment.kind !== "file") return;

      controllersRef.current.get(id)?.abort();
      controllersRef.current.delete(id);
      pendingUploadsRef.current.delete(id);
      uploadFailuresRef.current.delete(id);

      const nextAttachment: FileAttachment = {
        ...attachment,
        status: "uploading",
        progress: null,
        error: undefined,
        uploadedId: undefined,
      };

      setAttachments((current) =>
        current.map((item) => (item.id === id ? nextAttachment : item)),
      );
      void startUpload(nextAttachment);
    },
    [startUpload],
  );

  const clearAttachments = useCallback(() => {
    controllersRef.current.forEach((controller) => controller.abort());
    controllersRef.current.clear();
    pendingUploadsRef.current.clear();
    uploadFailuresRef.current.clear();
    objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    objectUrlsRef.current.clear();
    setAttachments([]);
  }, []);

  const waitForUploads = useCallback(async () => {
    let allSucceeded = true;

    while (pendingUploadsRef.current.size > 0) {
      const pending = Array.from(pendingUploadsRef.current.values());
      const results = await Promise.all(pending);

      if (results.some((result) => !result)) {
        allSucceeded = false;
      }
    }

    return allSucceeded && uploadFailuresRef.current.size === 0;
  }, []);

  const getCurrentAttachments = useCallback(() => attachmentsRef.current, []);

  return {
    attachments,
    addFiles,
    addPastedText,
    removeAttachment,
    retryAttachment,
    clearAttachments,
    waitForUploads,
    getCurrentAttachments,
  };
};
