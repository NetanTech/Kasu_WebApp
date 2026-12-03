import { useState, type RefObject } from "react";

import { useIsomorphicLayoutEffect } from "@/app/lib/hooks/useIsomorphicLayoutEffect";

export type DropdownPlacement = "bottom" | "top";

export interface DropdownPosition {
  top: number;
  left: number;
  width: number;
  /** Max height for the scrollable list inside the panel. */
  maxHeight: number;
  placement: DropdownPlacement;
}

export interface UseDropdownPositionOptions {
  /** Distance between the anchor and the panel. */
  gap?: number;
  /** Upper bound for the list height, before viewport clipping. */
  maxHeight?: number;
  /** Minimum breathing room kept at the viewport edges. */
  viewportPadding?: number;
  /** Use a different element as the anchor (e.g. a field wrapper). */
  resolveAnchor?: (element: HTMLElement | null) => HTMLElement | null;
  /** Scrollable element used to measure the panel's natural height. */
  measureRef?: RefObject<HTMLElement | null>;
}

/** The panel has a 1px border on each side. */
const PANEL_CHROME_HEIGHT = 2;

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const samePosition = (a: DropdownPosition | undefined, b: DropdownPosition) =>
  Boolean(
    a &&
      a.top === b.top &&
      a.left === b.left &&
      a.width === b.width &&
      a.maxHeight === b.maxHeight &&
      a.placement === b.placement,
  );

export function useDropdownPosition(
  anchorRef: RefObject<HTMLElement | null>,
  open: boolean,
  {
    gap = 4,
    maxHeight = 240,
    viewportPadding = 8,
    resolveAnchor,
    measureRef,
  }: UseDropdownPositionOptions = {},
): DropdownPosition | undefined {
  const [position, setPosition] = useState<DropdownPosition>();

  useIsomorphicLayoutEffect(() => {
    if (!open) {
      setPosition((previous) => (previous ? undefined : previous));
      return;
    }

    const update = () => {
      const anchor = resolveAnchor
        ? resolveAnchor(anchorRef.current)
        : anchorRef.current;
      if (!anchor) return;

      const rect = anchor.getBoundingClientRect();
      const visualViewport = window.visualViewport;
      const viewportHeight = visualViewport?.height ?? window.innerHeight;
      const viewportWidth = visualViewport?.width ?? window.innerWidth;

      // `scrollHeight` keeps the full content height even while the list is
      // clipped by its current max-height.
      const naturalListHeight = measureRef?.current?.scrollHeight ?? maxHeight;
      const desiredListHeight = Math.min(naturalListHeight, maxHeight);
      const desiredPanelHeight = desiredListHeight + PANEL_CHROME_HEIGHT;

      const roomBelow = viewportHeight - rect.bottom - gap - viewportPadding;
      const roomAbove = rect.top - gap - viewportPadding;

      const fitsBelow = desiredPanelHeight <= roomBelow;
      const fitsAbove = desiredPanelHeight <= roomAbove;
      const placement: DropdownPlacement =
        fitsBelow || (!fitsAbove && roomBelow >= roomAbove) ? "bottom" : "top";

      const availableRoom = placement === "bottom" ? roomBelow : roomAbove;
      const listMaxHeight = clamp(
        Math.min(desiredListHeight, availableRoom - PANEL_CHROME_HEIGHT),
        0,
        maxHeight,
      );
      const panelHeight = listMaxHeight + PANEL_CHROME_HEIGHT;

      const rawTop =
        placement === "bottom"
          ? rect.bottom + gap
          : rect.top - gap - panelHeight;
      const minTop = viewportPadding;
      const maxTop = Math.max(
        minTop,
        viewportHeight - panelHeight - viewportPadding,
      );

      const width = Math.min(
        rect.width,
        Math.max(1, viewportWidth - viewportPadding * 2),
      );
      const maxLeft = Math.max(
        viewportPadding,
        viewportWidth - width - viewportPadding,
      );

      const next: DropdownPosition = {
        top: clamp(rawTop, minTop, maxTop),
        left: clamp(rect.left, viewportPadding, maxLeft),
        width,
        maxHeight: listMaxHeight,
        placement,
      };

      setPosition((previous) => (samePosition(previous, next) ? previous : next));
    };

    update();

    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);

    const visualViewport = window.visualViewport;
    visualViewport?.addEventListener("resize", update);
    visualViewport?.addEventListener("scroll", update);

    const observer =
      typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(update);
    const observed = [anchorRef.current, measureRef?.current].filter(
      (element): element is HTMLElement => Boolean(element),
    );
    observed.forEach((element) => observer?.observe(element));

    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
      visualViewport?.removeEventListener("resize", update);
      visualViewport?.removeEventListener("scroll", update);
      observer?.disconnect();
    };
  }, [
    anchorRef,
    open,
    gap,
    maxHeight,
    viewportPadding,
    resolveAnchor,
    measureRef,
  ]);

  return open ? position : undefined;
}
