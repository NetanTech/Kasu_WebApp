
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import Avatar from "@/app/components/ui/Avatar";
import { ArrowDown } from "@/app/components/svgs/svg";
import ProfileMenuSheet from "./ProfileMenuSheet";
import LogoutConfirmModal from "./LogoutConfirmModal";
import {
  profileLogoutItem,
  profileMenuItems,
} from "./profileMenu.data";

const ProfileDropDown = () => {
  const pathName = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    setLogoutOpen(false);
    setSheetOpen(false);
    router.replace("/login");
  };

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 640px)");

    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setSheetOpen(false);
      } else {
        setOpen(false);
      }
    };

    desktopQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      desktopQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, []);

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

  const LogoutIcon = profileLogoutItem.icon;

  return (
    <>
      {/* Mobile trigger */}
      <button
        type="button"
        aria-label="Open account menu"
        aria-haspopup="dialog"
        aria-expanded={sheetOpen}
        onClick={() => {
          setOpen(false);
          setSheetOpen(true);
        }}
        className="inline-flex size-11 shrink-0 items-center justify-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:hidden"
      >
        <Avatar
          size="md"
          variant="image"
          src="/images/avatar.png"
          alt=""
        />
      </button>

      <ProfileMenuSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        onNavigate={() => setOpen(false)}
        onLogoutRequest={() => setLogoutOpen(true)}
      />

      {/* Desktop dropdown */}
      <div className="relative hidden h-14 w-[220px] sm:block">
        <motion.div
          ref={menuRef}
          layout
          initial={false}
          animate={{
            height: open ? "auto" : 56,
            borderRadius: 8,
            boxShadow: open
              ? "0 20px 50px rgba(0,0,0,0.15)"
              : "0 0 0 rgba(0,0,0,0)",
            translateY: open ? -2 : 0,
          }}
          transition={{
            height: {
              duration: 0.25,
              ease: [0.22, 1, 0.36, 1],
            },
            boxShadow: { duration: 0.2 },
            translateY: { duration: 0.2 },
          }}
          style={{ transformOrigin: "top" }}
          className="absolute top-0 left-0 right-0 z-50 flex flex-col overflow-hidden rounded-md bg-white border border-[#e7e7e7] px-2 py-1.5"
        >
          {/* Profile trigger */}
          <button
            type="button"
            aria-label="Toggle account menu"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
            className="flex h-11 w-full shrink-0 items-center gap-2.5 rounded-md text-left"
          >
            <Avatar
              size="md"
              variant="image"
              src="/images/avatar.png"
              alt="John Doe"
            />

            <span className="flex min-w-0 flex-1 flex-col items-start">
              <span className="body-small-medium text-black">
                John Doe
              </span>
              <span className="text-[#7f7f7f] body-xxsmall-regular truncate max-w-full">
                Johndoe345@email.com
              </span>
            </span>

            <motion.span
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="shrink-0"
            >
              <ArrowDown />
            </motion.span>
          </button>

          {/* Dropdown content */}
          <AnimatePresence initial={false}>
            {open && (
              <motion.ul
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{
                  duration: 0.18,
                  delay: 0.04,
                }}
                className="flex w-full flex-col gap-1 border-t border-[#eeeeee] mt-2 pt-2 pb-1"
              >
                {profileMenuItems.map(({ icon: Icon, title, href }) => (
                  <li key={title}>
                    <Link
                      className={`flex items-center gap-2.5 rounded-lg px-3 py-2 body-small-regular ${ pathName === href ? 'bg-blue-500 text-white' : 'text-black hover:bg-grey-50' } transition-colors`}
                      href={href}
                      onClick={() => setOpen(false)}
                    >
                      <Icon className="size-5 shrink-0" />
                      {title}
                    </Link>
                  </li>
                ))}

                <li aria-hidden="true" className="h-px w-full bg-[#e7e7e7] my-1" />

                <li>
                  <button
                    type="button"
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-error-500 body-small-regular hover:bg-error-50 transition-colors"
                    onClick={() => {
                      setOpen(false);
                      setLogoutOpen(true);
                    }}
                  >
                    <LogoutIcon className="size-5 shrink-0" />
                    {profileLogoutItem.title}
                  </button>
                </li>
              </motion.ul>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <LogoutConfirmModal
        open={logoutOpen}
        onOpenChange={setLogoutOpen}
        onConfirm={handleLogout}
      />
    </>
  );
};

export default ProfileDropDown;
