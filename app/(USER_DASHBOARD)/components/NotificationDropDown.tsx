"use client";

import { CheckCheckIcon, NotificationBell } from "@/app/components/svgs/svg";
import NotificationItem from "./NotificationItem";
import NotificationSheet from "./NotificationSheet";

import { initialNotifications, type Notification } from "@/notifications.data";

import { cn } from "cn";

import { AnimatePresence, motion } from "motion/react";
import React, { useRef, useState, useEffect } from "react";

const notificationTabs = [
  "all",
  "sales",
  "payments",
  "expenses",
  "inventory",
  "account",
];


const NotificationDropDown = () => {
  const [open, setOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [filter, setFilter] = useState("all");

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

  const filteredNotifications =
    filter === "all"
      ? notifications
      : notifications.filter(
          (notification) => notification.category === filter,
        );

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div className="relative z-50" ref={menuRef}>
      <button
        type="button"
        aria-label="Notifications"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="w-10 h-10 p-2 border border-[#e7e7e7] rounded-full"
      >
        <NotificationBell unread={notifications.some((n) => n.unread)} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute right-0 top-0 z-50 flex flex-col gap-3 p-3 bg-white overflow-hidden"
            initial={{
              width: 40,
              height: 40,
              borderRadius: 999,
            }}
            animate={{
              width: 520,
              height: 420,
              borderRadius: 12,
            }}
            exit={{
              width: 40,
              height: 40,
              
              borderRadius: 999,
            }}
            transition={{
              width: {
                duration: 0.3,
                ease: [0.22, 1, 0.36, 1],
              },
              height: {
                duration: 0.3,
                ease: [0.22, 1, 0.36, 1],
              },
              borderRadius: {
                duration: 0.15,
              },
            }}
            style={{
              transformOrigin: "top right",
              maxWidth: "calc(100vw - 2rem)",
              boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{
                duration: 0.2,
                delay: 0.12,
              }}
              className="flex flex-col gap-3 w-full min-w-0 h-full min-h-0"
            >
              {/* Header */}
              <div className="flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2">
                  <h6 className="font-medium">Notifications</h6>
                  <span className="text-[11px] font-medium text-blue-600 bg-blue-50 rounded-md px-2 py-0.5">
                    {notifications.filter((n) => n.unread).length} new
                  </span>
                </div>

                <button
                  onClick={markAllRead}
                  disabled={!notifications.some((n) => n.unread)}
                  className="body-xsmall-regular flex items-center gap-1.5 disabled:opacity-40"
                >
                  <CheckCheckIcon className="size-5" />
                  Mark all as read
                </button>
              </div>

              {/* Filters */}
              <div className="flex items-center border border-[#e7e7e7] rounded-md gap-1 overflow-x-auto w-fit   p-1 shrink-0 scrollbar-hide">
                {notificationTabs.map((notification) => {
                  const active = filter === notification;

                  return (
                    <button
                      key={notification}
                      onClick={() => setFilter(notification)}
                      className={cn(
                        "relative body-xsmall-regular capitalize p-1 px-3 rounded-sm whitespace-nowrap shrink-0 transition-colors z-0",
                        active
                          ? "text-white"
                          : "text-grey-500 hover:text-grey-900",
                      )}
                    >
                      {active && (
                        <motion.div
                          layoutId="notification-active-tab"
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

              {/* Notification List */}
              <div className="flex flex-col flex-1 min-h-0 overflow-y-auto ">
                {filteredNotifications.slice(0, 4).map((notification) => (
                  <NotificationItem
                    key={notification.id}
                    notification={notification}
                    onRead={markRead}
                  />
                ))}
              </div>

              {/* Footer */}
              <button
                onClick={() => {
                  setOpen(false);
                  setSheetOpen(true);
                }}
                className="w-full text-center body-xsmall-regular font-medium text-blue-600 hover:text-blue-700 py-1.5 transition-colors"
              >
                View all notifications
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <NotificationSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        notifications={notifications}
        filter={filter}
        onFilterChange={setFilter}
        onMarkAllRead={markAllRead}
        onRead={markRead}
      />
    </div>
  );
};

export default NotificationDropDown;
