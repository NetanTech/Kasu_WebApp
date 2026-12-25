"use client";
import { NotificationBell } from "@/app/components/svgs/svg";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { navigation } from "@/config/navigation";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { authEnabled } from "@/app/lib/api/config";
import {
  listNotifications,
  openNotification,
  type InboxNotification,
} from "@/app/lib/api/notifications";
import ProfileDropDown from "./profile/ProfileDropDown";
import NotificationDropDown from "./notifications/NotificationDropDown";
import NotificationDrawer from "./notifications/NotificationDrawer";
import {
  initialNotifications,
  type Notification,
} from "./notifications/notifications.data";

function formatWhen(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const diffMs = Date.now() - date.getTime();
  const minutes = Math.round(diffMs / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
}

function toNotification(item: InboxNotification): Notification {
  return {
    id: item.id,
    title: item.title,
    description: item.body,
    time: formatWhen(item.created_at),
    category: "account",
    unread: item.opened_at == null,
    href: item.brief_id ? "/reports" : undefined,
  };
}

const BoardHeader = () => {
  const router = useRouter();
  const [notifications, setNotifications] =
    useState<Notification[]>(initialNotifications);

  const refresh = useCallback(async () => {
    if (!authEnabled()) return;
    try {
      const items = await listNotifications();
      setNotifications(items.map(toNotification));
    } catch {
      setNotifications([]);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const markRead = async (id: string) => {
    const current = notifications.find((notification) => notification.id === id);
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id ? { ...notification, unread: false } : notification,
      ),
    );
    if (authEnabled()) {
      try {
        await openNotification(id);
      } catch {
        void refresh();
        return;
      }
    }
    if (current?.href) router.push(current.href);
  };

  const markAllRead = async () => {
    const unread = notifications.filter((notification) => notification.unread);
    setNotifications((prev) =>
      prev.map((notification) => ({
        ...notification,
        unread: false,
      })),
    );
    if (!authEnabled() || unread.length === 0) return;
    try {
      await Promise.all(unread.map((notification) => openNotification(notification.id)));
    } catch {
      void refresh();
    }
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
