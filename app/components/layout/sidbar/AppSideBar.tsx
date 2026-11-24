"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarRail,
} from "@/components/ui/sidebar";

import { Plus } from "lucide-react";
import Button from "../../ui/Button";
import { NavMain } from "./NavMain";

export default function AppSidebar() {
  return (
    <Sidebar collapsible="icon" className="border-none pl-3">
      <SidebarHeader className="px-8 pt-9.5 group-data-[collapsible=icon]:px-0">
        {/* Your logo */}
      </SidebarHeader>

      <SidebarContent className="gap-5.5 overflow-x-hidden overflow-y-auto pl-8 pr-4 pt-5 group-data-[collapsible=icon]:px-0">
        <NavMain />
      </SidebarContent>

      <SidebarFooter className="p-4">
        <Button
          leadingIcon={<Plus size={24} />}
          variant="secondary"
          size="lg"
          className="bg-white hover:bg-white group-data-[collapsible=icon]:size-10 group-data-[collapsible=icon]:p-2"
        >
          <span className="group-data-[collapsible=icon]:hidden">Add date</span>
        </Button>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
