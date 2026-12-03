"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarRail,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

import { Plus } from "lucide-react";
import Logo from "@/app/components/ui/Logo";
import { NavMain } from "./NavMain";

export default function AppSidebar() {
  return (
    <Sidebar collapsible="icon" className="border-none gap-8 pl-3">
      <SidebarHeader className="px-4 pt-6 lg:px-8 lg:pt-9.5 group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:pt-6 group-data-[collapsible=icon]:items-center">
        <Logo
          href="/dashboard"
          className="group-data-[collapsible=icon]:hidden"
        />
        <Logo
          href="/dashboard"
          compact
          className="hidden group-data-[collapsible=icon]:flex"
        />
      </SidebarHeader>

      <SidebarContent className="gap-1 overflow-x-hidden overflow-y-auto pl-4 pr-2 pt-5 lg:pl-8 lg:pr-4 group-data-[collapsible=icon]:px-2! group-data-[collapsible=icon]:items-center">
        <NavMain />
      </SidebarContent>

      <SidebarFooter className="p-4 group-data-[collapsible=icon]:p-2">
        <SidebarMenu className="group-data-[collapsible=icon]:items-center">
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Add date"
              className="h-auto gap-4 rounded-lg bg-white px-4 py-3 body-small-regular text-black hover:bg-blue-50! hover:text-black! [&_svg]:size-6 group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:rounded-lg group-data-[collapsible=icon]:bg-white group-data-[collapsible=icon]:p-2! group-data-[collapsible=icon]:[&_svg]:size-6"
            >
              <Plus size={24} />
              <span className="group-data-[collapsible=icon]:hidden">Add date</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
