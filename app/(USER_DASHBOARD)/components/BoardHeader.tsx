"use client";
import { NotificationBell } from "@/app/components/svgs/svg";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { navigation } from "@/config/navigation";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ProfileDropDown from "./profile/ProfileDropDown";
import NotificationDropDown from "./notifications/NotificationDropDown";
import NotificationDrawer from "./notifications/NotificationDrawer";
import {
  initialNotifications,
  type Notification,
} from "./notifications/notifications.data";

const BoardHeader = () => {
  const [notifications, setNotifications] =
    useState<Notification[]>(initialNotifications);

  const markAllRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({
        ...notification,
        unread: false,
      })),
    );
  };

  const markRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, unread: false }
          : notification,
      ),
    );
  };
  const pathname = usePathname();
  const items = navigation
    .flatMap((g) => g.item)
    .find(
      (i) => pathname === i.href || pathname.startsWith(`${i.href}/`),
    );
  return (
    <header className="relative z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-[#E7E7E7] bg-white py-0 pr-2 pl-4 sm:h-20 sm:pr-3 sm:pl-6 lg:pr-3 lg:pl-8">
      <div className="flex min-w-0 items-center gap-2">
        <SidebarTrigger className="-ml-1 lg:hidden" />
        <h1 className="truncate body-large-medium text-black">
          {items?.label}
        </h1>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        <div className="hidden lg:block">
          <NotificationDropDown
            notifications={notifications}
            onMarkRead={markRead}
            onMarkAllRead={markAllRead}
          />
        </div>

        <div className="lg:hidden">
          <NotificationDrawer
            notifications={notifications}
            trigger={
              <NotificationBell
                unread={notifications.some((n) => n.unread)}
                className="size-6"
              />
            }
            onMarkRead={markRead}
            onMarkAllRead={markAllRead}
          />
        </div>

        <ProfileDropDown />
      </div>
    </header>
  );
};

export default BoardHeader;
