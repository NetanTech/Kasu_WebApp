"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar";
import { navigation } from "@/config/navigation";

export function NavMain() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  return (
    <>
      {navigation.map((group) => (
        <SidebarGroup key={group.title} className="p-0">
          <SidebarMenu className="gap-5.5 group-data-[collapsible=icon]:items-center">
            {group.item.map((item) => {
              const Icon = item.icon;

              const isActive =
                pathname === item.href ||
                pathname.startsWith(item.href + "/");

              return (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    render={<Link href={item.href} />}
                    onClick={() => setOpenMobile(false)}
                    isActive={isActive}
                    tooltip={item.label}
                    className="h-auto gap-4 rounded-lg px-4 py-2 body-small-regular [&_svg]:size-6 hover:bg-blue-50! hover:text-black! data-active:bg-blue-500 data-active:text-white data-active:hover:bg-blue-50 data-active:hover:text-black data-active:shadow-[0px_2px_4px_0px_#1738291F/12] group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:rounded-lg group-data-[collapsible=icon]:p-2! group-data-[collapsible=icon]:[&_svg]:size-6"
                  >
                    <Icon size={"24"} />
                    <span className="group-data-[collapsible=icon]:hidden">
                      {item.label}
                    </span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      ))}
    </>
  );
}