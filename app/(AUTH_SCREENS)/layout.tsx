import React from "react";
import Logo from "../components/ui/Logo";
import LeftBar from "./components/LeftBar";
import MobileHero from "./components/MobileHero";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-[#4E4891] lg:h-auto lg:min-h-dvh lg:items-center lg:justify-center lg:overflow-visible lg:bg-blue-50 lg:px-6 lg:py-8">
      <div className="layout-shell relative flex min-h-0 flex-1 flex-col lg:grid lg:min-h-[min(43.75rem,85dvh)] lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,1fr)] lg:overflow-hidden lg:rounded-[20px] lg:bg-white">
        <MobileHero />
        {/* Left Panel: Image container */}
        <LeftBar />
        {/* Form sheet: rounded panel rising over the hero on mobile/tablet */}
        <div className="relative z-10 -mt-10 lg:-mt-0 flex min-h-0 flex-1 flex-col overflow-hidden rounded-t-[24px] bg-white shadow-[0_-8px_32px_-16px_rgba(10,8,35,0.45)] sm:rounded-t-[32px] lg:z-auto lg:h-full lg:flex-none lg:rounded-none lg:shadow-none">
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pt-8 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:px-10 md:px-12 lg:h-full lg:px-8 lg:py-8 lg:pr-12">
            <div className="mx-auto flex min-h-full w-full max-w-130.5 flex-col justify-center">
              <Logo className="mb-8 lg:hidden" />
              <div className="w-full">{children}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;
