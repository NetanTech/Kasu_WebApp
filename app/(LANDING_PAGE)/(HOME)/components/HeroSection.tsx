"use client";

import Link from "next/link";
import type { RefObject } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowRight } from "@/app/components/svgs/svg";
import AmbientGlow from "../../components/AnimatedGlow";
import DashboardPreview from "./DashboardPreview";
import { blurSoft, blurUp, ease } from "./landingMotion";

type HeroSectionProps = {
  heroRef: RefObject<HTMLDivElement | null>;
};

const heroCta =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[10px] px-6 py-3.5 text-sm leading-5 font-normal tracking-[-0.02em] whitespace-nowrap transition-colors duration-150 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 motion-reduce:transition-none sm:w-auto";

const heroCascade: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.2, delayChildren: 0.08 } },
};

const headingCascade: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.3 } },
};

const lineCascade: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

/** The yellow marker behind "AI" draws itself out from the centre. */
const highlightMark: Variants = {
  hidden: { opacity: 0, scaleX: 0.55 },
  show: {
    opacity: 1,
    scaleX: 1,
    transition: { duration: 0.7, ease, delay: 0.5 },
  },
};

export default function HeroSection({ heroRef }: HeroSectionProps) {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section ref={heroRef} className="relative w-full overflow-hidden">
      <AmbientGlow
        className="min-h-[calc(100svh-5rem)]"
        intensity={200}
        cloudSpeed={300}
        waveSpeed={26}
        blur={10}
      >
        <div className="flex w-full flex-col items-center">
          <motion.div
            initial={reduceMotion ? false : "hidden"}
            animate="show"
            variants={heroCascade}
            className="mx-auto flex w-full max-w-[64rem] flex-col items-center gap-5 px-5 pt-8 pb-10 text-center sm:gap-[1.43rem] sm:px-6 sm:pb-12"
          >
            <motion.h1
              variants={headingCascade}
              className="flex flex-col items-center gap-5 text-grey-800 sm:gap-[1.43rem]"
            >
              <motion.span
                variants={lineCascade}
                className="flex items-center justify-center gap-x-1.5 font-galdeano text-[clamp(2rem,1.39rem_+_2.61vw,4rem)] leading-[1.125] font-normal tracking-[-0.05em] whitespace-nowrap"
              >
                <motion.span variants={blurUp}>Your</motion.span>
                <motion.span
                  variants={lineCascade}
                  className="inline-flex items-center"
                >
                  <motion.span
                    variants={blurUp}
                    className="relative inline-flex items-center justify-center"
                  >
                    <motion.span
                      aria-hidden="true"
                      variants={highlightMark}
                      className="absolute inset-x-0 top-[9%] bottom-[9%] rotate-[6.544deg] rounded-[0.21em] bg-yellow-100"
                    />
                    <span className="relative z-10 px-[0.44em] text-[0.833em] leading-[1.2] tracking-[-0.02em] text-yellow-800">
                      AI
                    </span>
                  </motion.span>
                  <motion.span variants={blurUp}>Business</motion.span>
                </motion.span>
              </motion.span>

              <motion.span
                variants={blurUp}
                className="block text-[clamp(2rem,1.39rem_+_2.61vw,4rem)] leading-[1.125] font-semibold tracking-[-0.02em] text-black [text-shadow:0_14px_22px_rgba(16,25,40,0.14),0_0_3px_rgba(16,25,40,0.04)]"
              >
                Analyst.
              </motion.span>
            </motion.h1>

            <motion.p
              variants={blurSoft}
              className="max-w-[42rem] text-[clamp(1rem,0.93rem_+_0.31vw,1.25rem)] leading-[1.56] font-normal tracking-[-0.02em] text-pretty text-[#334155]"
            >
              KASU turns your business data into clear intelligence — helping
              you understand what happened, why it happened, and what to pay
              attention to next.
            </motion.p>

            <motion.div
              variants={blurSoft}
              className="flex w-full flex-col items-stretch justify-center gap-4 pt-[9px] pb-[5px] sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Link
                href="/login"
                className={`${heroCta} bg-blue-500 text-white shadow-[0_4px_4px_0_rgba(0,0,0,0.25),0_1px_2px_0_rgba(0,0,0,0.05)] hover:bg-blue-400 active:bg-blue-700`}
              >
                Try the demo
                <ArrowRight size={12} className="shrink-0" />
              </Link>

              <a
                href="#how-it-works"
                className={`${heroCta} bg-white text-blue-800 shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] hover:bg-blue-50 active:bg-blue-50`}
              >
                See How KASU Works
              </a>
            </motion.div>
          </motion.div>

          <div className="w-full max-w-[calc(68rem_+_3rem)] px-5 pb-16 sm:px-6">
            <div className="mx-auto w-full max-w-[68rem]">
              <DashboardPreview />
            </div>
          </div>
        </div>
      </AmbientGlow>
    </section>
  );
}
