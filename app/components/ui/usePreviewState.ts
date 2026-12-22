"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { isDataState, type DataState } from "./states";

const PREVIEW_CYCLE: DataState[] = ["loading", "empty", "error", "default"];
const PREVIEW_INTERVAL = 1500;

/**
 * Resolves the state a page should render.
 *
 * - Live routes render `empty` by default (no demo data) until backend data is wired.
 * - `previewStates` (prop) or `?preview=states` cycles through every state so
 *   loading, empty, error, and demo/default views can be reviewed.
 * - `?preview=loading|empty|error|default` pins a single state.
 */
export function usePreviewState(previewStates = false): DataState {
  const [state, setState] = useState<DataState>("empty");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const preview = new URLSearchParams(window.location.search).get("preview");
    const enabled = previewStates || preview === "states" || isDataState(preview);

    if (!enabled) return;

    if (isDataState(preview)) {
      const timeout = window.setTimeout(() => setState(preview), 0);
      return () => window.clearTimeout(timeout);
    }

    let index = 0;
    const cycle = () => {
      setState(PREVIEW_CYCLE[index]);
      index = (index + 1) % PREVIEW_CYCLE.length;
    };

    const start = window.setTimeout(cycle, 0);
    const interval = window.setInterval(cycle, PREVIEW_INTERVAL);

    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
  }, [previewStates]);

  return state;
}

const noopSubscribe = () => () => {};

/**
 * True when the page should show demo/preview data: the `previewStates` prop or any
 * `?preview=` value. Reads the URL without an effect; the server render uses the prop only.
 */
export function usePreviewMode(previewStates = false): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => previewStates || new URLSearchParams(window.location.search).has("preview"),
    () => previewStates,
  );
}
