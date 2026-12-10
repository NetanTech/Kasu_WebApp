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
    href: "/settings/profile",
  },
  {
    icon: DashboardCircleSettings,
    title: "General",
    href: "/settings/general",
  },
  {
    icon: BadgeAlertIcon,
    title: "Alert",
    href: "/settings/alert",
  },
  {
    icon: More02Icon,
    title: "Products",
    href: "/settings/products",
  },
  {
    icon: Tags,
    title: "Categories",
    href: "/settings/categories",
  },
  {
    icon: DataTransferHorizontal,
    title: "Data and Privacy",
    href: "/settings/data-and-privacy",
  },
];

export const profileLogoutItem = {
  icon: LogOutIcon,
  title: "Logout",
};
