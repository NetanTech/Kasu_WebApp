"use client";
import { navigation } from "@/config/navigation";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import Button from "../ui/Button";
import { Plus } from "lucide-react";

const Sidebar = () => {
  const pathname = usePathname();
  return (
    <aside className="fixed bg-[#F4F4F4] w-[min(var(--layout-sidebar),85vw)] shrink-0 lg:static lg:w-(--layout-sidebar) lg:translate-x-0 h-screen inset-0 left-0 z-40 hidden pt-9.5 pl-8 py-6 lg:flex flex-col gap-5.5">
      

      <nav className="flex-1 space-y-5.5 overflow-y-auto">
        {navigation.map((group) => (
          <div key={group.title}>
            {group.item.map((item) => {
              const Icon = item.icon;

              const isActive =
                pathname === item.href || pathname.startsWith(item.href + "/");

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-4 rounded-lg px-4 py-2 body-small-regular transition-colors ${
                    isActive
                      ? "bg-blue-500 text-white shadow-[0px_2px_4px_0px_#1738291F/12]"
                      : "text-black hover:bg-blue-50"
                  }`}
                >
                  <Icon size={"24"} />

                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <Button
        leadingIcon={<Plus size={"24"} />}
        variant="secondary"
        size="lg"
        className="bg-white hover:bg-white"
      >
        Add date
      </Button>
    </aside>
  );
};

export default Sidebar;
