export const SIDEBAR_COOKIE_NAME = "sidebar_state";
export const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;

/**
 * The sidebar is expanded unless the cookie explicitly says otherwise.
 * This keeps the default layout for first-time visitors.
 */
export const getSidebarOpenFromCookie = (value: string | undefined) =>
  value !== "false";
