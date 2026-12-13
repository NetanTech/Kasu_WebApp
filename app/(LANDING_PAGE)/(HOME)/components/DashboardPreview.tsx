"use client";

import { useRef, useState } from "react";
import { useIsomorphicLayoutEffect } from "@/app/lib/hooks/useIsomorphicLayoutEffect";
import DashboardMock, {
  DASHBOARD_MOCK_HEIGHT,
  DASHBOARD_MOCK_WIDTH,
} from "./DashboardMock";

export default function DashboardPreview() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useIsomorphicLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const updateScale = () => {
      setScale(viewport.getBoundingClientRect().width / DASHBOARD_MOCK_WIDTH);
    };

    updateScale();

    const observer = new ResizeObserver(updateScale);
    observer.observe(viewport);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      role="img"
      aria-label="Preview of the KASU analytics dashboard"
      className="w-full"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none w-full select-none rounded-2xl border border-[#E2E8F0]/80 bg-white p-3 shadow-[0_25px_50px_-12px_rgba(15,23,42,0.15)]"
      >
        <div className="overflow-hidden rounded-xl border border-[#F1F5F9] bg-[#F8FAFC]">
          {/* Browser chrome */}
          <div className="flex h-10 items-center justify-between gap-3 border-b border-[#E2E8F0]/70 bg-[#F1F5F9]/90 px-3 sm:px-4">
            <div className="flex min-w-0 items-center gap-2">
              <span className="size-2.5 shrink-0 rounded-full bg-[#FB7185]" />
              <span className="size-2.5 shrink-0 rounded-full bg-[#FBBF24]" />
              <span className="size-2.5 shrink-0 rounded-full bg-[#34D399]" />
              <span className="ml-1 min-w-0 truncate font-mono text-[12px] leading-4 text-[#64748B]">
                kasu.app/analyst/overview
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <span className="size-2 rounded-full bg-[#10B981]" />
              <span className="hidden text-[11px] leading-[16.5px] font-medium text-[#64748B] sm:block">
                KASU Core Active
              </span>
            </div>
          </div>

          {/* Dashboard screen */}
          <div
            ref={viewportRef}
            className="relative aspect-[1026/563] w-full overflow-hidden bg-[#F4F4F4]"
          >
            <div
              className="absolute top-0 left-0 origin-top-left"
              style={{
                width: DASHBOARD_MOCK_WIDTH,
                height: DASHBOARD_MOCK_HEIGHT,
                transform: `scale(${scale})`,
                visibility: scale > 0 ? "visible" : "hidden",
              }}
            >
              <DashboardMock />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
