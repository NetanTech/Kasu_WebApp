"use client";

import { useMemo, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { Drawer } from "@base-ui/react/drawer";
import { CheckCheck, ChevronsUpDown, X } from "lucide-react";

import NotificationItem from "./NotificationItem";
import type { Notification } from "@/notifications.data";
import Select from "@/app/components/ui/Select";

const COMPACT_SNAP_POINT = 0.45;
const EXPANDED_SNAP_POINT = 0.95;
const INITIAL_NOTIFICATION_COUNT = 3;

const filters = [
  { label: "All", value: "all" },
  { label: "Sales", value: "sales" },
  { label: "Payments", value: "payments" },
  { label: "Expenses", value: "expenses" },
  { label: "Inventory", value: "inventory" },
  { label: "Account", value: "account" },
] as const;

type FilterValue = (typeof filters)[number]["value"];

interface NotificationDrawerProps {
  notifications: Notification[];
  trigger: ReactNode;
  onMarkRead?: (id: number) => void;
  onMarkAllRead?: () => void;
}

const NotificationDrawer = ({
  notifications,
  trigger,
  onMarkRead,
  onMarkAllRead,
}: NotificationDrawerProps) => {
  const [open, setOpen] = useState(false);
  const [snapPoint, setSnapPoint] = useState<number | string | null>(
    COMPACT_SNAP_POINT,
  );

  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const isExpanded = snapPoint === EXPANDED_SNAP_POINT;

  const unreadCount = notifications.filter(
    (notification) => notification.unread,
  ).length;

  const filteredNotifications = useMemo(() => {
    if (activeFilter === "all") return notifications;

    return notifications.filter(
      (notification) => notification.category === activeFilter,
    );
  }, [notifications, activeFilter]);

  const visibleNotifications = isExpanded
    ? filteredNotifications
    : filteredNotifications.slice(0, INITIAL_NOTIFICATION_COUNT);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);

    if (nextOpen) {
      setSnapPoint(COMPACT_SNAP_POINT);
    }
  };

  const expandDrawer = () => {
    setSnapPoint(EXPANDED_SNAP_POINT);
  };

  const collapseDrawer = () => {
    setSnapPoint(COMPACT_SNAP_POINT);
  };

  return (
    <Drawer.Root
      open={open}
      onOpenChange={handleOpenChange}
      snapPoints={[COMPACT_SNAP_POINT, EXPANDED_SNAP_POINT]}
      snapPoint={snapPoint}
      onSnapPointChange={setSnapPoint}
      snapToSequentialPoints
    >
      {/* Trigger */}
      <Drawer.Trigger
        aria-label="Open notifications"
        className="inline-flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-blue-500 lg:hidden w-10 h-10 p-2 border border-[#e7e7e7] rounded-full"
      >
        {trigger}
      </Drawer.Trigger>

      <Drawer.Portal>
        <Drawer.Backdrop
          className="
            fixed inset-0 z-50 bg-black/30
            transition-opacity duration-300
            data-[ending-style]:opacity-0
            data-[starting-style]:opacity-0
          "
        />

        <Drawer.Viewport className="fixed inset-0 z-50 flex items-end justify-center">
          <Drawer.Popup
            className="
              relative flex h-[95dvh] w-full flex-col
              overflow-hidden rounded-t-2xl bg-white
              shadow-2xl outline-none
              transition-transform duration-300 ease-out
              data-[ending-style]:translate-y-full
              data-[starting-style]:translate-y-full
            "
            style={{
              transform:
                "translateY(calc(var(--drawer-snap-point-offset) + var(--drawer-swipe-movement-y)))",
            }}
          >
            <Drawer.Content className="flex min-h-0 flex-1 flex-col">
              {/* Fixed header */}
              <div className="shrink-0 px-5 pt-3">
                {/* Drag handle */}
                <div className="mb-5 flex justify-center">
                  <div className="h-1 w-9 rounded-full bg-gray-300" />
                </div>

                {/* Title */}
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <Drawer.Title className="text-lg font-semibold text-black">
                      Notifications
                    </Drawer.Title>

                    <Drawer.Description className="mt-1 text-xs text-gray-500">
                      Stay updated with your business activities.
                    </Drawer.Description>
                  </div>

                  <div className="flex items-center gap-3">
                    {unreadCount > 0 && (
                      <span className="rounded-sm bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-600">
                        {unreadCount} unread
                      </span>
                    )}

                    <Drawer.Close
                      aria-label="Close notifications"
                      className="flex size-9 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100"
                    >
                      <X className="size-5" />
                    </Drawer.Close>
                  </div>
                </div>

                {/* Filters */}
                <div className="flex items-center justify-between w-full">
                  <div className="w-30">
                    <Select value={activeFilter} onChange={(v) =>setActiveFilter(v as "all" | "sales" | 'payments' | "expenses" | 'inventory' | "account") } options={[...filters]} size="sm" chevronIcon={ <ChevronsUpDown size={15}/> }/>
                  </div>

                  <div className=""/>
                  {isExpanded && unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-500 hover:text-blue-600"
                    >
                      <CheckCheck className="size-4" />
                      Mark all as read
                    </button>
                  )}
                </div>

               
              </div>

              {/* Scrollable notification list */}
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-5">
                {visibleNotifications.length > 0 ? (
                  <div className="flex flex-col">
                    {visibleNotifications.map((notification) => (
                      <NotificationItem
                        key={notification.id}
                        notification={notification}
                        onRead={() => onMarkRead?.(notification.id)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="flex min-h-40 flex-col items-center justify-center gap-2 text-center">
                    <div className="flex size-12 items-center justify-center rounded-full bg-gray-100">
                      <CheckCheck className="size-5 text-gray-400" />
                    </div>

                    <p className="text-sm font-medium text-gray-700">
                      No notifications
                    </p>

                    <p className="text-xs text-gray-500">
                      There are no notifications in this category.
                    </p>
                  </div>
                )}
              </div>

              
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
};

export default NotificationDrawer;
