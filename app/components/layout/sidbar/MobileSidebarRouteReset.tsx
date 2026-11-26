"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useSidebar } from "@/components/ui/sidebar";

/**
 * Lives outside the mobile Sheet so it stays mounted while the drawer opens.
 * Closing from inside the Sheet would dismiss it as soon as it mounts.
 */
export function MobileSidebarRouteReset() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  useEffect(() => {
    setOpenMobile(false);
  }, [pathname, setOpenMobile]);

  return null;
}
