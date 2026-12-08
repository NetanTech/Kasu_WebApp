/**
 * Shared state vocabulary for data-driven sections.
 *
 * Every analytics section renders one of these four states. Section-level
 * state maps let a page show different states per card/table while keeping a
 * single source of truth for the union.
 */
export type DataState = "default" | "empty" | "error" | "loading";

export const isDataState = (value: string | null): value is DataState =>
  value === "default" ||
  value === "empty" ||
  value === "error" ||
  value === "loading";
