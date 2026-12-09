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
  id: number;
  title: string;
  description: string;
  time: string;
  category: NotificationCategory;
  unread?: boolean;
};

export const initialNotifications: Notification[] = [
  {
    id: 1,
    title: "New sale recorded",
    description: "You recorded a new sale of ₦125,000.",
    time: "3 min ago",
    category: "sales",
    unread: true,
  },
  {
    id: 2,
    title: "Payment received",
    description: "₦85,000 was received from a customer.",
    time: "25 min ago",
    category: "payments",
    unread: true,
  },
  {
    id: 3,
    title: "Expense recorded",
    description: "A new business expense of ₦18,500 was added.",
    time: "1 hour ago",
    category: "expenses",
    unread: true,
  },
  {
    id: 4,
    title: "Low stock alert",
    description: "Wireless headphones are running low on stock.",
    time: "2 hours ago",
    category: "inventory",
  },
  {
    id: 5,
    title: "New customer added",
    description: "A new customer was added to your records.",
    time: "4 hours ago",
    category: "account",
  },
  {
    id: 6,
    title: "Withdrawal successful",
    description: "Your withdrawal of ₦50,000 was recorded.",
    time: "Yesterday",
    category: "payments",
  },
  {
    id: 7,
    title: "Sales report available",
    description: "Your latest sales summary is ready to view.",
    time: "Yesterday",
    category: "sales",
  },
];