"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { Activity, Banknote, BookOpen, RefreshCw } from "lucide-react";
import { ease } from "./landingMotion";

const titleText = "Give the businesses you serve clearer evidence.";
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

const cardsContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const cardReveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease },
  },
};

const features = [
  {
    title: "Pre-loan view",
    description:
      "Revenue, cash flow and activity signals with confidence levels.",
    icon: Banknote,
  },
  {
    title: "Borrower monitoring",
    description:
      "Early warning when a financed business starts to struggle.",
    icon: Activity,
  },
  {
    title: "Renewal",
    description: "Performance history to support renewal decisions.",
    icon: RefreshCw,
  },
  {
    title: "Portfolio insight",
    description: "Spot stressed sectors, locations or borrower groups.",
    icon: BookOpen,
  },
];

export default function InstitutionsSection() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section className="w-full bg-white">
      <div className="mx-auto w-full max-w-[90rem] px-[clamp(1.25rem,4.23vw,6rem)] py-[clamp(2.5rem,4vw,4.5rem)]">
        <div className="mx-auto flex w-full max-w-[68rem] flex-col gap-6 rounded-[20px] bg-blue-500 px-[clamp(1.25rem,3vw,2.75rem)] py-[clamp(2rem,3.5vw,2.75rem)]">
          <span className="inline-flex w-fit items-center justify-center rounded-lg bg-blue-300 px-4 py-2 text-[14px] leading-5 font-medium tracking-[-0.02em] text-white">
            For institutions and platforms
          </span>

          <div className="flex flex-col gap-6">
            <div className="flex max-w-[49.875rem] flex-col gap-4">
              <motion.h2
                initial={reduceMotion ? false : "hidden"}
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                variants={titleContainer}
                className="text-[clamp(1.75rem,1.35rem_+_1.2vw,2.5rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-white"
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

              <p className="max-w-[49.875rem] text-[clamp(1rem,0.95rem_+_0.2vw,1.125rem)] leading-[1.55] font-normal tracking-[-0.02em] text-[#E9E9E9]">
                Microfinance banks, lenders and software platforms can use KASU,
                with the merchant&rsquo;s consent, to see business health in an
                explainable way.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <motion.div
                initial={reduceMotion ? false : "hidden"}
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={cardsContainer}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
              >
                {features.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div
                      key={feature.title}
                      variants={cardReveal}
                      className="flex min-h-[172px] flex-col gap-4 rounded-lg bg-blue-400 p-4"
                    >
                      <div className="flex flex-col gap-2">
                        <div className="flex size-10 items-center justify-center rounded bg-blue-50 text-blue-400">
                          <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                        </div>
                        <h3 className="text-[18px] leading-7 font-medium tracking-[-0.02em] text-white">
                          {feature.title}
                        </h3>
                        <p className="max-w-[14rem] text-[14px] leading-5 font-normal tracking-[-0.02em] text-blue-50">
                          {feature.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>

              <p className="text-[12px] leading-5 font-normal tracking-[-0.02em] text-white/90">
                KASU supports your own credit process. It does not approve or
                reject loans. A KASU Intelligence API for software partners is
                planned
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
