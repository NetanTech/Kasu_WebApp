import type { Metadata } from "next";
import type { ReactNode } from "react";
import RequireAuth from "../components/auth/RequireAuth";

export const metadata: Metadata = {
  title: "Onboarding",
  description: "Set up your business on Kasu.",
};

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <RequireAuth>
      <div className="flex min-h-dvh items-center justify-center bg-white lg:bg-blue-50 lg:px-6 lg:py-8">
        <div className="layout-shell flex h-dvh w-full flex-col overflow-hidden bg-white lg:h-[min(43.75rem,85dvh)] lg:rounded-[20px]">
          {children}
        </div>
      </div>
    </RequireAuth>
  );
};

export default Layout;
