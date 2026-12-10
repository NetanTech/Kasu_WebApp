
import React from "react";
import BoardHeader from "@/app/(USER_DASHBOARD)/components/BoardHeader";
import {
  SidebarProvider,
  SidebarInset,
} from "@/components/ui/sidebar";
import AppSidebar from "./sidbar/AppSideBar";
import { MobileSidebarRouteReset } from "./sidbar/MobileSidebarRouteReset";

const DashboardShell = ({
  children,
  defaultOpen = true,
}: {
  children: React.ReactNode;
  defaultOpen?: boolean;
}) => {
  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <MobileSidebarRouteReset />
      <AppSidebar />

      <SidebarInset className="min-w-0 transition-all h-full max-h-svh bg-[#F4F4F4]">
        <div className="m-0 flex transition-all h-svh min-w-0 flex-col overflow-hidden bg-white sm:m-3 sm:h-[calc(100svh-1.5rem)] sm:rounded-2xl">
          <BoardHeader />

          <main className="flex min-h-0 mb-5 h-full flex-1 flex-col overflow-y-auto px-(--layout-dashboard-gutter) py-4 sm:py-6">
            <div className="mx-auto flex min-h-full w-full min-w-0 max-w-[min(100%,90rem)] flex-1 flex-col">
              {children}
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default DashboardShell;
