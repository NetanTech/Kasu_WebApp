import type { Variants } from "motion/react";

/** Shared entrance easing (matches the landing header). */
export const ease = [0.22, 1, 0.26, 1] as [number, number, number, number];

/** Blur + rise used by the hero heading lines. */
export const blurUp: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(14px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease },
  },
};

/** Softer blur + rise for supporting copy and CTAs. */
export const blurSoft: Variants = {
  hidden: { opacity: 0, y: 14, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease },
  },
};

/** Sidebar rows: blur slide in from the left. */
export const blurLeft: Variants = {
  hidden: { opacity: 0, x: -16, filter: "blur(6px)" },
  show: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease },
  },
};

/** Panels and toolbars: settle up from below. */
export const riseIn: Variants = {
  hidden: { opacity: 0, y: 10, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease },
  },
};
