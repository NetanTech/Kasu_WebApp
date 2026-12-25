import {
  ShoppingBag,
  Wallet,
  Receipt,
  Package,
  UserRound,
  type LucideIcon,
} from "lucide-react";

export const notificationTabs = [
  "all",
  "sales",
  "payments",
  "expenses",
  "inventory",
  "account",
] as const;

export type NotificationCategory = Exclude<
  (typeof notificationTabs)[number],
  "all"
>;

export const categoryStyles: Record<
  NotificationCategory,
  { icon: LucideIcon; iconColor: string; iconBg: string }
> = {
  sales: {
    icon: ShoppingBag,
    iconColor: "text-slate-600",
    iconBg: "bg-slate-100",
  },
  payments: {
    icon: Wallet,
    iconColor: "text-stone-600",
    iconBg: "bg-stone-100",
  },
  expenses: {
    icon: Receipt,
    iconColor: "text-zinc-600",
    iconBg: "bg-zinc-100",
  },
  inventory: {
    icon: Package,
    iconColor: "text-gray-600",
    iconBg: "bg-gray-100",
  },
  account: {
    icon: UserRound,
    iconColor: "text-neutral-600",
    iconBg: "bg-neutral-100",
  },
};

export type Notification = {
  id: string;
  title: string;
  description: string;
  time: string;
  category: NotificationCategory;
  unread?: boolean;
  href?: string;
};

// Starts empty; replace with notifications fetched from the backend.
export const initialNotifications: Notification[] = [];