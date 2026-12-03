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
        <button
          type="button"
          aria-label="Notifications"
          className="w-10 h-10 p-2 border border-[#e7e7e7] rounded-full"
        >
            <NotificationBell />
        </button>

        <button
          type="button"
          aria-label="Account menu"
          className="flex items-center gap-2.5 rounded-lg sm:border sm:border-[#e7e7e7] sm:py-1.5 sm:pr-3 sm:pl-2"
        >
            <Avatar size="md" variant="image" src={'/images/avatar.png'} alt="John Doe" />
            <span className="hidden flex-col items-start sm:flex">
                <span className="body-small-medium text-black">John Doe</span>
                <span className="text-[#7f7f7f] body-xxsmall-regular">Johndoe345@email.com</span>
            </span>
            <ArrowDown className="hidden sm:block" />
        </button>
      </div>
    </header>
  );
};

export default BoardHeader;
