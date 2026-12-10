"use client";

import Link from "next/link";
import Avatar from "@/app/components/ui/Avatar";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { profileLogoutItem, profileMenuItems } from "./profileMenu.data";

type ProfileMenuSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate?: () => void;
  onLogoutRequest?: () => void;
};

const ProfileMenuSheet = ({
  open,
  onOpenChange,
  onNavigate,
  onLogoutRequest,
}: ProfileMenuSheetProps) => {
  const handleNavigate = () => {
    onOpenChange(false);
    onNavigate?.();
  };

  const handleLogout = () => {
    onLogoutRequest?.();
  };

  const LogoutIcon = profileLogoutItem.icon;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        style={{
          left: 10,
          right: 10,
          bottom: 10,
          maxHeight: "calc(100dvh - 20px)",
        }}
        className="gap-0 overflow-hidden rounded-2xl border border-[#E7E7E7] bg-white p-0 text-black shadow-2xl"
      >
        <header className="shrink-0 border-b border-[#E7E7E7] px-5 pt-3 pb-4 pr-14">
          <div
            aria-hidden="true"
            className="mx-auto mb-3 h-1 w-10 rounded-full bg-grey-100"
          />

          <SheetTitle className="sr-only">Account menu</SheetTitle>
          <SheetDescription className="sr-only">
            Profile, settings, and account actions.
          </SheetDescription>

          <div className="flex items-center gap-3">
            <Avatar
              size="md"
              variant="image"
              src="/images/avatar.png"
              alt=""
            />
            <div className="flex min-w-0 flex-col">
              <p className="body-small-medium text-black">John Doe</p>
              <p className="truncate body-xxsmall-regular text-[#7f7f7f]">
                Johndoe345@email.com
              </p>
            </div>
          </div>
        </header>

        <nav
          aria-label="Account"
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2"
        >
          <ul className="flex flex-col gap-1">
            {profileMenuItems.map(({ icon: Icon, title, href }) => (
              <li key={title}>
                <Link
                  href={href}
                  onClick={handleNavigate}
                  className="flex min-h-11 items-center gap-2 rounded-lg px-3 py-2.5 body-small-regular text-black hover:bg-grey-50"
                >
                  <Icon className="size-5" />
                  {title}
                </Link>
              </li>
            ))}
          </ul>

          <div className="my-2 h-px bg-[#e7e7e7]" />

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full min-h-11 items-center gap-2 rounded-lg px-3 py-2.5 body-small-regular text-error-500 hover:bg-error-50"
          >
            <LogoutIcon className="size-5" />
            <span className="text-error-500">{profileLogoutItem.title}</span>
          </button>
        </nav>

        <div
          aria-hidden="true"
          className="shrink-0 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
        />
      </SheetContent>
    </Sheet>
  );
};

export default ProfileMenuSheet;
