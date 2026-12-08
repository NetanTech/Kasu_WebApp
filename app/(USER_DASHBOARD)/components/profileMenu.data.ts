import {
  BadgeAlertIcon,
  DashboardCircleSettings,
  DataTransferHorizontal,
  LogOutIcon,
  More02Icon,
  ProfileSettings,
  Tags,
} from "@/app/components/svgs/svg";

export const profileMenuItems = [
  {
    icon: ProfileSettings,
    title: "Profile",
    href: "/settings",
  },
  {
    icon: DashboardCircleSettings,
    title: "General",
    href: "/settings",
  },
  {
    icon: BadgeAlertIcon,
    title: "Alert",
    href: "/settings",
  },
  {
    icon: More02Icon,
    title: "Products",
    href: "/settings",
  },
  {
    icon: Tags,
    title: "Categories",
    href: "/settings",
  },
  {
    icon: DataTransferHorizontal,
    title: "Data and Privacy",
    href: "/settings",
  },
];

export const profileLogoutItem = {
  icon: LogOutIcon,
  title: "Logout",
  href: "/logout",
};
