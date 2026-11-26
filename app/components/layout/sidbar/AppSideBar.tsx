"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarRail,
} from "@/components/ui/sidebar";

import { Plus } from "lucide-react";
import Logo from "@/app/components/ui/Logo";
import Button from "../../ui/Button";
import { NavMain } from "./NavMain";

export default function AppSidebar() {
  return (
    <Sidebar collapsible="icon" className="border-none gap-8 pl-3">
      <SidebarHeader className="px-4 pt-6 lg:px-8 lg:pt-9.5 group-data-[collapsible=icon]:px-0">
        <Logo
          href="/dashboard"
          className="group-data-[collapsible=icon]:hidden"
        />
      </SidebarHeader>

      <SidebarContent className="gap-1 overflow-x-hidden overflow-y-auto pl-4 pr-2 pt-5 lg:pl-8 lg:pr-4 group-data-[collapsible=icon]:px-0!">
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
