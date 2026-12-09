
"use client";

import { CheckCheckIcon } from "@/app/components/svgs/svg";
import { Bell } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "cn";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

import NotificationItem from "./NotificationItem";
import {
  notificationTabs,
  type Notification,
} from "@/notifications.data";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  notifications: Notification[];
  filter: string;
  onFilterChange: (filter: string) => void;
  onMarkAllRead: () => void;
  onRead: (id: number) => void;
};

const NotificationSheet = ({
  open,
  onOpenChange,
  notifications,
  filter,
  onFilterChange,
  onMarkAllRead,
  onRead,
}: Props) => {
  const filteredNotifications =
    filter === "all"
      ? notifications
      : notifications.filter(
          (notification) => notification.category === filter
        );

  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="data-[side=right]:sm:max-w-150 p-0 flex flex-col gap-0 overflow-hidden"
      >
        {/* Header */}
        <SheetHeader className="px-5 pt-6 pb-4 gap-2">
          <div className="flex items-center justify-between pr-8">
            <div className="flex items-center gap-2">
              <SheetTitle className="text-base font-semibold">
                Notifications
              </SheetTitle>

              <span className="text-[11px] font-medium text-blue-600 bg-blue-50 rounded-sm px-2 py-0.5">
                {unreadCount} new
              </span>
            </div>

            
          </div>

          <SheetDescription className="text-xs text-grey-400">
            Stay updated with what&apos;s happening in your business.
          </SheetDescription>
        </SheetHeader>

        {/* Filters */}
        <div className="px-5 pb-4 border-b border-[#eeeeee]">
          <div className="flex items-center border border-[#e7e7e7] rounded-md gap-1 overflow-x-auto w-full p-1 scrollbar-hide">
            {notificationTabs.map((notification) => {
              const active = filter === notification;

              return (
                <button
                  key={notification}
                  onClick={() => onFilterChange(notification)}
                  className={cn(
                    "relative body-xsmall-regular capitalize p-1 px-3 rounded-sm whitespace-nowrap shrink-0 z-0 transition-colors",
                    active
                      ? "text-white"
                      : "text-grey-500 hover:text-grey-900"
                  )}
                >
                  {active && (
                    <motion.div
                      layoutId="notification-sheet-active-tab"
                      className="absolute inset-0 bg-blue-500 rounded-sm -z-10"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}

                  {notification}
                </button>
              );
            })}
          </div>
        </div>

        {/* Notification List */}
        <div className="flex-1 min-h-0 overflow-y-auto px-3 py-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredNotifications.length > 0 ? (
              <motion.div
                layout
                className="flex flex-col"
              >
                {filteredNotifications.map((notification) => (
                  <motion.div
                    layout
                    key={notification.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{
                      duration: 0.18,
                      layout: {
                        type: "spring",
                        stiffness: 400,
                        damping: 35,
                      },
                    }}
                  >
                    <NotificationItem
                      notification={notification}
                      onRead={onRead}
                    />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center min-h-[280px] gap-2"
              >
                <div className="size-12 rounded-full bg-grey-50 flex items-center justify-center">
                  <Bell className="size-5 text-grey-400" />
                </div>

                <p className="body-medium-medium">
                  No notifications
                </p>

                <p className="body-xsmall-regular text-grey-400">
                  You&apos;re all caught up in this category.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-[#eeeeee] flex items-center justify-between shrink-0">
          <p className="body-xsmall-regular text-grey-400">
            {filteredNotifications.length} notifications
          </p>

          <button
            type="button"
            onClick={() => {
              onFilterChange("all");
              onMarkAllRead();
            }}
            className="body-xsmall-regular text-blue-600 hover:text-blue-700 font-medium transition-colors"
          >
            Mark everything as read
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default NotificationSheet;
