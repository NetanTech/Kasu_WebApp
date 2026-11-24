"use client";
import { ArrowDown, NotificationBell } from "@/app/components/svgs/svg";
import Avatar from "@/app/components/ui/Avatar";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { navigation } from "@/config/navigation";
import { usePathname } from "next/navigation";
import React from "react";

const BoardHeader = () => {
  const pathname = usePathname();
  const items = navigation
    .flatMap((g) => g.item)
    .find((i) => i.href === pathname);
  return (
    <header className="relative z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-[#E7E7E7] bg-white py-0 pr-2 pl-4 sm:h-20 sm:pr-3 sm:pl-6 lg:pr-3 lg:pl-8">
      <div className="flex min-w-0 items-center gap-2">
        <SidebarTrigger className="-ml-1" />
        <h1 className="truncate body-large-medium text-black">{items?.label}</h1>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        <button className="rounded-full w-10 h-10 border border-[#e7e7e7] p-2">
            <NotificationBell />
        </button>

        <button className="flex items-center gap-2.5 py-1.5 pr-3 pl-2 border border-[#e7e7e7] rounded-lg">
            <Avatar size="md" variant="image" src={'/images/avatar.png'}  />
            <div className="flex items-start flex-col">
                <p className="body-small-medium text-black">John Doe</p>
                <p className="text-[#7f7f7f] body-xxsmall-regular">Johndoe345@email.com</p>
            </div>
            <ArrowDown />
        </button>
      </div>
    </header>
  );
};

export default BoardHeader;
