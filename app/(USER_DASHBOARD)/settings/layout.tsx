"use client";

import { cn } from "cn";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { settingsSections } from "./settingsSections";

const SettingsLayout = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const activeSection =
    settingsSections.find((section) => section.href === pathname) ??
    settingsSections[0];
  const isPageHeading = activeSection.emphasis === "page";

  return (
    <div className="w-full flex flex-col gap-8 items-start">
      <div className="flex w-full flex-col gap-5.75">
        <div className="flex flex-col gap-1.5 items-start">
          <h2
            className={cn(
              "text-black tracking-[-0.02em]",
              isPageHeading
                ? "text-[28px] leading-9 font-semibold md:text-[32px] md:leading-10"
                : "text-[18px] leading-6 font-semibold md:text-[20px] md:leading-7 lg:text-[24px] lg:leading-8",
            )}
          >
            {activeSection.title}
          </h2>
          <p
            className={
              isPageHeading
                ? "body-small-regular text-grey-300"
                : "body-xsmall-medium text-grey-300"
            }
          >
            {activeSection.description}
          </p>
        </div>

        <nav
          aria-label="Settings sections"
          className="relative flex w-full items-center gap-2 rounded-xl overflow-x-auto bg-white p-1.5 border border-[#e7e7e7] scrollbar-hide md:w-auto md:max-w-fit"
        >
          {settingsSections.map((section) => {
            const isActive = pathname === section.href;

            return (
              <Link
                key={section.href}
                href={section.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative z-0 flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-lg body-xsmall-regular capitalize px-2 py-2 transition-colors md:px-4",
                  isActive
                    ? "font-medium text-white"
                    : "text-grey-400 hover:text-black",
                )}
              >
                {isActive && (
                  <motion.span
                    aria-hidden="true"
                    layoutId="settings-active-tab"
                    className="absolute inset-0 -z-10 rounded-lg bg-blue-500"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 34,
                    }}
                  />
                )}

                {section.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {children}
    </div>
  );
};

export default SettingsLayout;
