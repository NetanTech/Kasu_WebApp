"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type Variants,
} from "motion/react";
import { ease, blurSoft } from "./landingMotion";

const titleText = "Is my business actually growing?";
const titleWords = titleText.split(" ");

const blurReveal: Variants = {
  hidden: { opacity: 0, filter: "blur(10px)" },
  show: {
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease },
  },
};

const titleContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

function CountUpNumber({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion() ?? false;
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => {
    const formatted =
      decimals > 0 ? latest.toFixed(decimals) : Math.round(latest).toString();
    return `${prefix}${formatted}${suffix}`;
  });

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      motionValue.set(value);
      return;
    }
    const controls = animate(motionValue, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
    });
    return () => controls.stop();
  }, [inView, reduceMotion, motionValue, value]);

  return <motion.span ref={ref} className={className}>{rounded}</motion.span>;
}

const statItem: Variants = {
  hidden: { opacity: 0, filter: "blur(8px)" },
  show: {
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease },
  },
};

const statsContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

export default function RealGrowthSection() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section className="w-full bg-white">
      <div className="mx-auto flex w-full max-w-[90rem] flex-col items-center gap-[clamp(2.5rem,4.5vw,3.8125rem)] px-[clamp(1.25rem,4.23vw,6rem)] py-[clamp(3rem,5.2vw,5.625rem)]">
        <div className="flex w-full max-w-[49.875rem] flex-col items-center gap-4">
          <motion.h2
            initial={reduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            variants={titleContainer}
            className="text-center text-[clamp(1.75rem,1.35rem_+_1.2vw,2.5rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-black"
          >
            {titleWords.map((word, index) => (
              <motion.span
                key={`${word}-${index}`}
                variants={blurReveal}
                className="mr-[0.25em] inline-block"
              >
                {word}
              </motion.span>
            ))}
          </motion.h2>

          <motion.p
            initial={reduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            variants={blurSoft}
            className="max-w-[49.875rem] text-center text-[clamp(1rem,0.95rem_+_0.2vw,1.125rem)] leading-[1.55] font-normal tracking-[-0.02em] text-grey-400"
          >
            Selling more naira is not the same as selling more. KASU compares
            your growth with inflation so you can see real progress.
          </motion.p>
        </div>

        <motion.p
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          variants={statsContainer}
          className="w-full max-w-[55.8125rem] text-center text-[clamp(1.5rem,1.2rem_+_1.1vw,2rem)] leading-[1.25] font-medium tracking-[-0.02em] text-black"
        >
          <motion.span variants={statItem} className="inline">
            <CountUpNumber value={20} suffix="%" className="text-blue-400" />{" "}
            revenue growth
          </motion.span>{" "}
          <motion.span variants={statItem} className="inline">
            −
          </motion.span>{" "}
          <motion.span variants={statItem} className="inline">
            <CountUpNumber value={15} suffix="%" className="text-blue-400" />{" "}
            inflation
          </motion.span>{" "}
          <motion.span variants={statItem} className="inline">
            =
          </motion.span>{" "}
          <motion.span variants={statItem} className="inline">
            <CountUpNumber
              value={4.3}
              decimals={1}
              prefix="≈"
              suffix="%"
              className="text-blue-400"
            />{" "}
            real growth
          </motion.span>
        </motion.p>
      </div>
    </section>
  );
}
