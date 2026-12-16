"use client";

import { authEnabled } from "@/app/lib/api/config";
import { getAccessToken } from "@/app/lib/api/session";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

type RequireAuthProps = {
  children: ReactNode;
  /** Where to send users with no session. */
  redirectTo?: string;
};

/** Client gate for signed-in areas. Skips when auth is not enabled. */
export default function RequireAuth({
  children,
  redirectTo = "/login",
}: RequireAuthProps) {
  const router = useRouter();
  const [ready, setReady] = useState(!authEnabled());

  useEffect(() => {
    if (!authEnabled()) {
      setReady(true);
      return;
    }
    if (!getAccessToken()) {
      router.replace(redirectTo);
      return;
    }
    setReady(true);
  }, [router, redirectTo]);

  if (!ready) {
    return (
      <div className="flex min-h-[40vh] w-full items-center justify-center text-sm text-grey-300">
        Checking session…
      </div>
    );
  }

  return children;
}
