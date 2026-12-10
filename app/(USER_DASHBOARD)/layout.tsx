import type { ReactNode } from "react";
import { cookies } from "next/headers";
import DashboardShell from "../components/layout/DashboardShell";

export const instant = false;

const SIDEBAR_COOKIE_NAME = "sidebar_state";

const Layout = async ({ children }: { children: ReactNode }) => {
  const cookieStore = await cookies();
  const defaultOpen =
    cookieStore.get(SIDEBAR_COOKIE_NAME)?.value !== "false";

  return (
    <DashboardShell defaultOpen={defaultOpen}>{children}</DashboardShell>
  );
};

export default Layout;
