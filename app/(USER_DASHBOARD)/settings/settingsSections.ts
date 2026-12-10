export type SettingsSection = {
  /** Label shown in the settings tab bar. */
  label: string;
  href: string;
  title: string;
  description: string;
  /** `page` uses the larger Business-profile heading; `section` uses the compact settings heading. */
  emphasis: "page" | "section";
};

export const settingsSections: SettingsSection[] = [
  {
    label: "profile",
    href: "/settings/profile",
    title: "Business profile",
    description: "Who KASU is analysing.",
    emphasis: "page",
  },
  {
    label: "general",
    href: "/settings/general",
    title: "Settings",
    description: "Everything that shapes how KASU works for you.",
    emphasis: "section",
  },
  {
    label: "alert",
    href: "/settings/alert",
    title: "Settings",
    description: "Everything that shapes how KASU works for you.",
    emphasis: "section",
  },
  {
    label: "products",
    href: "/settings/products",
    title: "Settings",
    description: "Everything that shapes how KASU works for you.",
    emphasis: "section",
  },
  {
    label: "categories",
    href: "/settings/categories",
    title: "Settings",
    description: "Everything that shapes how KASU works for you.",
    emphasis: "section",
  },
  {
    label: "data and privacy",
    href: "/settings/data-and-privacy",
    title: "Settings",
    description: "Everything that shapes how KASU works for you.",
    emphasis: "section",
  },
];
