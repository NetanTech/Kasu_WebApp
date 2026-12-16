import type { ReactNode } from "react";
import { cookies } from "next/headers";
import RequireAuth from "../components/auth/RequireAuth";
import DashboardShell from "../components/layout/DashboardShell";
import {
  getSidebarOpenFromCookie,
  SIDEBAR_COOKIE_NAME,
} from "@/lib/sidebar-state";

export const instant = false;

const Layout = async ({ children }: { children: ReactNode }) => {
  const cookieStore = await cookies();
  const defaultOpen = getSidebarOpenFromCookie(
    cookieStore.get(SIDEBAR_COOKIE_NAME)?.value,
  );

  return (
    <RequireAuth>
      <DashboardShell defaultOpen={defaultOpen}>{children}</DashboardShell>
    </RequireAuth>
  );
};

export default Layout;
