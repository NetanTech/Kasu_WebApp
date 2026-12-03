export const DROPDOWN_PANEL =
  "fixed z-[80] overflow-hidden rounded-lg border border-[#E0E2E7] bg-white shadow-[0_4px_30px_0_rgba(46,45,116,0.10)]";

/** List heights are set inline so the dropdown can adapt to the viewport. */
export const DROPDOWN_LIST_MAX_HEIGHT = 240;
export const DROPDOWN_LIST_TALL_MAX_HEIGHT = 320;

export const DROPDOWN_LIST = "overflow-y-auto py-2 outline-none";
export const DROPDOWN_LIST_TALL = "overflow-y-auto py-2 outline-none";

export const DROPDOWN_SCROLLBAR =
  "[scrollbar-width:thin] [scrollbar-color:var(--color-blue-500)_#F0F1F3] " +
  "[&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-[#F0F1F3] " +
  "[&::-webkit-scrollbar-thumb]:bg-blue-500";

export const DROPDOWN_ROW_TEXT =
  "text-sm leading-5 md:text-base md:leading-6 font-medium tracking-[-0.02em]";

export const DROPDOWN_ROW_ACTIVE_BG = "bg-[#EFEFFD]";
export const DROPDOWN_ROW_ACTIVE_TEXT = "text-blue-500";
export const DROPDOWN_ROW_IDLE_TEXT = "text-[#858D9D]";
export const DROPDOWN_ROW_DISABLED = "cursor-not-allowed text-grey-100";
