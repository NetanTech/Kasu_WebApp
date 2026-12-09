"use client";

import { useCallback, useLayoutEffect, useRef } from "react";

import {
  MAX_TEXTAREA_HEIGHT,
  MIN_TEXTAREA_HEIGHT,
} from "./composer.utils";

export const useAutoResizeTextarea = (value: string) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lastWidthRef = useRef(0);
  const frameRef = useRef<number | null>(null);

  const resizeTextarea = useCallback(() => {
    const textarea = textareaRef.current;

    if (!textarea) return;

    textarea.style.height = "auto";

    // Chrome includes a wrapped placeholder in scrollHeight. An empty composer
    // must still start at one text line, so ignore the placeholder measurement.
    const nextHeight = textarea.value
      ? Math.min(textarea.scrollHeight, MAX_TEXTAREA_HEIGHT)
      : MIN_TEXTAREA_HEIGHT;

    textarea.style.height = `${nextHeight}px`;
    textarea.style.overflowY =
      textarea.value && textarea.scrollHeight > MAX_TEXTAREA_HEIGHT
        ? "auto"
        : "hidden";
  }, []);

  useLayoutEffect(() => {
    resizeTextarea();
  }, [resizeTextarea, value]);

  useLayoutEffect(() => {
    const textarea = textareaRef.current;

    if (!textarea || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 0;

      if (Math.abs(width - lastWidthRef.current) < 0.5) return;

      lastWidthRef.current = width;

      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }

      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = null;
        resizeTextarea();
      });
    });

    observer.observe(textarea);

    return () => {
      observer.disconnect();

      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, [resizeTextarea]);

  return { textareaRef, resizeTextarea };
};
