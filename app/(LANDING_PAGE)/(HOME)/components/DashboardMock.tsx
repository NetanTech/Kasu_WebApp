"use client";

import { useEffect, useRef, useState } from "react";
import type { ComponentType, ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type Variants,
} from "motion/react";
import { CalendarDays, ChevronDown, Plus, RefreshCcw } from "lucide-react";
import {
  AiBrain,
  Cash2,
  DashbaordCircle,
  DatabaseSync,
  DirectboxDefault,
  Messages,
  MoneySend,
  Note,
  Profile2User,
  Settings2,
} from "@/app/components/svgs/sidebar";
import { NotificationBell } from "@/app/components/svgs/svg";
import { cn } from "@/lib/utils";
import { blurLeft, ease, riseIn } from "./landingMotion";

export const DASHBOARD_MOCK_WIDTH = 1026;
export const DASHBOARD_MOCK_HEIGHT = 563;

type NavItem = {
  label: string;
  icon: ComponentType<{ size?: string; className?: string }>;
  active?: boolean;
};

const navItems: NavItem[] = [
  { label: "Dashboard", icon: DashbaordCircle, active: true },
  { label: "Ask Kasu", icon: AiBrain },
  { label: "Sales", icon: Messages },
  { label: "Expenses", icon: MoneySend },
  { label: "Inventory", icon: DirectboxDefault },
  { label: "Customers", icon: Profile2User },
  { label: "Cash Flow", icon: Cash2 },
  { label: "Reports", icon: Note },
  { label: "Data Sources", icon: DatabaseSync },
  { label: "Settings", icon: Settings2 },
];

const chartData = [
  { month: "Jan", revenue: 1_900_000, profit: 2_400_000 },
  { month: "Feb", revenue: 2_100_000, profit: 1_500_000 },
  { month: "Mar", revenue: 2_200_000, profit: 1_600_000 },
  { month: "Apr", revenue: 1_800_000, profit: 1_400_000 },
  { month: "May", revenue: 2_500_000, profit: 1_700_000 },
  { month: "Jun", revenue: 2_300_000, profit: 1_700_000 },
  { month: "Jul", revenue: 2_000_000, profit: 2_800_000 },
  { month: "Aug", revenue: 2_800_000, profit: 2_500_000 },
  { month: "Sep", revenue: 3_400_000, profit: 2_900_000 },
  { month: "Oct", revenue: 4_400_000, profit: 3_100_000 },
  { month: "Nov", revenue: 3_900_000, profit: 2_900_000 },
  { month: "Dec", revenue: 3_300_000, profit: 2_500_000 },
];

const CHART_WIDTH = 700;
const CHART_HEIGHT = 157;
const CHART_PADDING = { top: 8, right: 6, bottom: 22, left: 34 };
const CHART_MAX = 5_000_000;

const chartX = (index: number) =>
  CHART_PADDING.left +
  (index / (chartData.length - 1)) *
    (CHART_WIDTH - CHART_PADDING.left - CHART_PADDING.right);

const chartY = (value: number) =>
  CHART_PADDING.top +
  (1 - value / CHART_MAX) *
    (CHART_HEIGHT - CHART_PADDING.top - CHART_PADDING.bottom);

const linePath = (key: "revenue" | "profit") =>
  chartData
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"} ${chartX(index).toFixed(1)} ${chartY(
          point[key],
        ).toFixed(1)}`,
    )
    .join(" ");

const areaPath = (key: "revenue" | "profit") => {
  const lastIndex = chartData.length - 1;
  const baseline = CHART_HEIGHT - CHART_PADDING.bottom;

  return `${linePath(key)} L ${chartX(lastIndex).toFixed(1)} ${baseline} L ${chartX(
    0,
  ).toFixed(1)} ${baseline} Z`;
};

const revenueLine = linePath("revenue");
const profitLine = linePath("profit");
const revenueArea = areaPath("revenue");
const profitArea = areaPath("profit");

const yTicks = [5_000_000, 4_000_000, 3_000_000, 2_000_000, 1_000_000, 0];

const compactMillions = (value: number) =>
  value === 0 ? "₦0" : `₦${value / 1_000_000}M`;

const formatMillions = (value: number) => `₦${value.toFixed(2)}M`;
const formatCompactNaira = (value: number) =>
  value >= 1 ? `₦${value.toFixed(2)}M` : `₦${Math.round(value * 1000)}K`;

/* ------------------------------------------------------------------ */
/* Entrance choreography                                               */
/* ------------------------------------------------------------------ */

const dashboardCascade: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const navCascade: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045 } },
};

const activeNavItem: Variants = {
  hidden: { opacity: 0, x: -18, scale: 0.96, filter: "blur(6px)" },
  show: {
    opacity: 1,
    x: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease },
  },
};

const cardCascade: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const cardIn: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.94, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease },
  },
};

const chartCascade: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.02, delayChildren: 0.3 } },
};

const chartFade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.45, ease } },
};

const revenueDraw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 1.5, ease: "easeInOut", delay: 0.35 },
  },
};

const profitDraw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 1.6, ease: "easeInOut", delay: 0.55 },
  },
};

const revenueAreaIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.9, ease, delay: 0.7 } },
};

const profitAreaIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.9, ease, delay: 0.85 } },
};

const ConfidenceBadge = ({ tone }: { tone: "high" | "medium" }) => (
  <span
    className={cn(
      "shrink-0 rounded-full px-1.5 py-0.5 text-[8px] leading-3 font-semibold",
      tone === "high"
        ? "bg-[#0F973D1C] text-green-600"
        : "bg-grey-50 text-grey-300",
    )}
  >
    {tone === "high" ? "High conf." : "Med conf."}
  </span>
);

const Trend = ({
  direction,
  value,
}: {
  direction: "up" | "down";
  value: string;
}) => (
  <span
    className={cn(
      "flex items-center gap-0.5 text-[9px] leading-3 font-medium",
      direction === "up" ? "text-green-600" : "text-error-500",
    )}
  >
    <span aria-hidden="true">{direction === "up" ? "↑" : "↓"}</span>
    {value}
  </span>
);

const StatCard = ({
  title,
  value,
  format,
  tone,
  bottom,
  index,
  start,
}: {
  title: string;
  value: number;
  format: (value: number) => string;
  tone: "high" | "medium";
  bottom: ReactNode;
  index: number;
  start: boolean;
}) => {
  const reduceMotion = useReducedMotion() ?? false;
  const count = useMotionValue(0);
  const display = useTransform(count, (current) => format(current));

  useEffect(() => {
    if (reduceMotion) {
      count.set(value);
      return;
    }

    if (!start) return;

    const controls = animate(count, value, {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
      delay: 0.5 + index * 0.08,
    });

    return () => controls.stop();
  }, [count, index, reduceMotion, start, value]);

  return (
    <motion.div
      variants={cardIn}
      className="flex min-h-[96px] flex-col justify-between rounded-lg border border-[#E7E7E7] bg-white p-3"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-[9px] leading-3 font-semibold tracking-[0.06px] text-grey-400 uppercase">
          {title}
        </p>
        <ConfidenceBadge tone={tone} />
      </div>

      <div className="flex flex-col gap-1.5">
        <motion.p className="text-[20px] leading-none font-semibold tracking-[-0.02em] text-black">
          {display}
        </motion.p>
        <div className="flex items-center gap-1 text-[9px] leading-3 text-grey-400">
          {bottom}
        </div>
      </div>
    </motion.div>
  );
};

const pulseX = chartX(chartData.length - 1);
const pulseY = chartY(chartData[chartData.length - 1].profit);

const DashboardChart = ({ play }: { play: boolean }) => {
  const reduceMotion = useReducedMotion() ?? false;
  const [looping, setLooping] = useState(false);

  // Only start the ambient loop once the draw-on has finished.
  useEffect(() => {
    if (!play || reduceMotion) return;

    const timer = window.setTimeout(() => setLooping(true), 2400);
    return () => window.clearTimeout(timer);
  }, [play, reduceMotion]);

  return (
    <motion.svg
      variants={chartCascade}
      viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
      preserveAspectRatio="none"
      className="h-full w-full"
      role="presentation"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="landing-revenue-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BAB8D5" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#BAB8D5" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="landing-profit-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#221A76" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#221A76" stopOpacity="0" />
        </linearGradient>
      </defs>

      {yTicks.map((tick) => {
        const y = chartY(tick);

        return (
          <motion.g key={tick} variants={chartFade}>
            <line
              x1={CHART_PADDING.left}
              x2={CHART_WIDTH - CHART_PADDING.right}
              y1={y}
              y2={y}
              stroke="#E9E9E9"
              strokeDasharray={tick === 0 ? undefined : "3 4"}
            />
            <text
              x={CHART_PADDING.left - 6}
              y={y + 2.5}
              textAnchor="end"
              fontSize="8"
              fill="#9A9A9A"
            >
              {compactMillions(tick)}
            </text>
          </motion.g>
        );
      })}

      <motion.path d={revenueArea} fill="url(#landing-revenue-fill)" variants={revenueAreaIn} />
      <motion.path d={profitArea} fill="url(#landing-profit-fill)" variants={profitAreaIn} />
      <motion.path
        d={revenueLine}
        fill="none"
        stroke="#BAB8D5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={revenueDraw}
      />
      <motion.path
        d={profitLine}
        fill="none"
        stroke="#221A76"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={profitDraw}
      />

      {looping && (
        <motion.path
          d={profitLine}
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.85"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="0.07 0.93"
          initial={{ strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: -1 }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            repeatDelay: 1.5,
            ease: "linear",
          }}
        />
      )}

      {chartData.map((point, index) => (
        <motion.text
          key={point.month}
          variants={chartFade}
          x={chartX(index)}
          y={CHART_HEIGHT - 5}
          textAnchor="middle"
          fontSize="8"
          fill="#9A9A9A"
        >
          {point.month}
        </motion.text>
      ))}

      {looping && (
        <>
          <motion.circle
            cx={pulseX}
            cy={pulseY}
            r={3}
            fill="#221A76"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.4, ease }}
          />
          <motion.circle
            cx={pulseX}
            cy={pulseY}
            fill="none"
            stroke="#221A76"
            strokeWidth="1.25"
            initial={{ r: 3, opacity: 0 }}
            animate={{ r: [3, 9], opacity: [0.5, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
          />
        </>
      )}
    </motion.svg>
  );
};

export default function DashboardMock() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const isInView = useInView(rootRef, { once: true, amount: 0.25 });
  const show = reduceMotion || isInView;

  return (
    <motion.div
      ref={rootRef}
      initial={reduceMotion ? false : "hidden"}
      animate={show ? "show" : "hidden"}
      variants={dashboardCascade}
      className="flex bg-[#F4F4F4] text-black"
      style={{
        width: DASHBOARD_MOCK_WIDTH,
        height: DASHBOARD_MOCK_HEIGHT,
      }}
    >
      {/* Sidebar */}
      <aside className="flex w-[232px] shrink-0 flex-col border-r border-[#E7E7E7] bg-[#F4F4F4] px-4 py-5">
        <motion.img
          variants={blurLeft}
          src="/assets/kasulogo.svg"
          alt=""
          width={120}
          height={45}
          className="mb-6 h-9 w-24 object-contain object-left"
        />

        <motion.nav variants={navCascade} className="flex flex-col gap-1">
          {navItems.map(({ label, icon: Icon, active }) => (
            <motion.div
              key={label}
              variants={active ? activeNavItem : blurLeft}
              className={cn(
                "flex h-8 items-center gap-3 rounded-lg px-3 text-[13px] leading-4 tracking-[-0.02em]",
                active
                  ? "bg-blue-500 text-white shadow-[0_2px_4px_0_rgba(23,56,41,0.12)]"
                  : "text-grey-500",
              )}
            >
              <Icon size="16" className="shrink-0" />
              <span>{label}</span>
            </motion.div>
          ))}
        </motion.nav>

        <motion.div
          variants={blurLeft}
          className="mt-auto flex h-9 items-center gap-3 rounded-lg bg-white px-3 text-[13px] leading-4 text-black shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]"
        >
          <Plus size={16} className="text-grey-400" />
          Add data
        </motion.div>
      </aside>

      {/* App panel */}
      <div className="flex min-w-0 flex-1 bg-[#F4F4F4] p-3 pl-0">
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-2xl bg-white">
          <motion.header
            variants={riseIn}
            className="flex h-14 shrink-0 items-center justify-between border-b border-[#E7E7E7] px-5"
          >
            <p className="text-[16px] leading-6 font-medium tracking-[-0.02em] text-black">
              Dashboard
            </p>

            <div className="flex items-center gap-3">
              <div className="grid size-7 place-items-center rounded-full border border-[#E7E7E7] bg-white text-grey-500">
                <NotificationBell className="h-3.5 w-auto" />
              </div>
              <div className="grid size-7 place-items-center rounded-full bg-blue-50 text-[9px] font-semibold text-blue-700">
                AO
              </div>
            </div>
          </motion.header>

          <main className="flex min-h-0 flex-1 flex-col gap-4 p-5">
            <div className="flex shrink-0 items-start justify-between gap-4">
              <motion.div variants={riseIn}>
                <p className="text-[18px] leading-6 font-medium tracking-[-0.02em] text-black">
                  Good morning
                </p>
                <p className="mt-0.5 text-[11px] leading-4 text-grey-300">
                  {"Here's how your business is doing this month."}
                </p>
              </motion.div>

              <motion.div variants={riseIn} className="flex items-center gap-2">
                <div className="flex h-8 items-center gap-1.5 rounded-lg border border-[#E7E7E7] bg-white px-3 text-[10px] leading-3 font-medium text-black">
                  <RefreshCcw className="size-3 text-grey-400" />
                  Refresh
                </div>
                <div className="flex h-8 items-center gap-1.5 rounded-lg border border-[#E7E7E7] bg-white px-3 text-[10px] leading-3 font-medium text-black">
                  <CalendarDays className="size-3 text-grey-400" />
                  This Month
                  <ChevronDown className="size-2.5 text-grey-400" />
                </div>
              </motion.div>
            </div>

            <motion.div
              variants={cardCascade}
              className="grid shrink-0 grid-cols-4 gap-3"
            >
              <StatCard
                index={0}
                start={show}
                title="Revenue"
                value={4.82}
                format={formatMillions}
                tone="high"
                bottom={
                  <>
                    <Trend direction="up" value="12%" />
                    <span>vs last month</span>
                  </>
                }
              />
              <StatCard
                index={1}
                start={show}
                title="Gross Profit"
                value={1.35}
                format={formatMillions}
                tone="high"
                bottom={
                  <>
                    <span className="font-medium text-black">Margin 28%</span>
                    <span className="text-grey-300">•</span>
                    <span>Target 30%</span>
                  </>
                }
              />
              <StatCard
                index={2}
                start={show}
                title="Expenses"
                value={0.9}
                format={formatCompactNaira}
                tone="high"
                bottom={
                  <>
                    <Trend direction="up" value="9%" />
                    <span>vs last month</span>
                  </>
                }
              />
              <StatCard
                index={3}
                start={show}
                title="Est. net profit"
                value={0.45}
                format={formatCompactNaira}
                tone="medium"
                bottom={
                  <>
                    <Trend direction="down" value="14%" />
                    <span>vs last month</span>
                  </>
                }
              />
            </motion.div>

            <motion.section
              variants={riseIn}
              className="flex min-h-0 flex-1 flex-col gap-2 rounded-xl border border-grey-50 bg-white p-4"
            >
              <div className="flex shrink-0 items-start justify-between gap-4">
                <div>
                  <p className="text-[15px] leading-5 font-medium tracking-[-0.02em] text-black">
                    Revenue and Profit
                  </p>
                  <p className="text-[10px] leading-4 text-grey-300">
                    12-month commercial progression across wet and dry trading
                    seasons
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <div className="flex items-center gap-1">
                    <span className="size-2.5 rounded-full bg-blue-200" />
                    <span className="text-[9px] leading-3 text-black">
                      Revenue
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="size-2.5 rounded-full bg-blue-500" />
                    <span className="text-[9px] leading-3 text-black">
                      Net Profit
                    </span>
                  </div>
                  <span className="flex h-6 items-center rounded-md border border-[#E7E7E7] px-2 text-[9px] font-medium text-grey-500">
                    2024
                  </span>
                </div>
              </div>

              <div className="min-h-0 flex-1">
                <DashboardChart play={show} />
              </div>

              <div className="flex h-8 shrink-0 items-center justify-between gap-4 rounded-lg bg-grey-50 px-3 text-[9px] leading-3">
                <p className="truncate text-grey-500">
                  Profit fell mainly because rice cost 21% more from wholesale
                  mills.
                </p>
                <p className="shrink-0 font-medium text-grey-400">
                  View driver breakdown →
                </p>
              </div>
            </motion.section>
          </main>
        </div>
      </div>
    </motion.div>
  );
}
