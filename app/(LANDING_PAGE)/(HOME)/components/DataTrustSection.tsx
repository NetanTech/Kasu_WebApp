"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { History, Lock, ShieldCheck, Tag } from "lucide-react";
import { ease } from "./landingMotion";

const titleText = "Your data stays yours";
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

const points = [
  {
    title: "Privacy & Consent",
    description:
      "Zero third-party monetization of your commercial records. Sovereign data isolation with bank-grade encryption at rest and in transit.",
    icon: Lock,
  },
  {
    title: "Full Audit History",
    description:
      "Every entry maintains an immutable modification ledger and links directly back to the original counter photo slip or raw audio timestamp.",
    icon: History,
  },
  {
    title: "Clear Data Labels",
    description:
      "Explicit visual tags on every card: [Known], [Calculated], and [Estimated] so you always know certainty levels.",
    icon: Tag,
  },
  {
    title: "Confidence Levels",
    description:
      "Transparent High, Medium, and Low certainty rankings inform you exactly when human manager confirmation is suggested.",
    icon: ShieldCheck,
  },
];

export default function DataTrustSection() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section className="w-full border-t border-blue-50 bg-[#F9F9F9]">
      <div className="mx-auto flex w-full max-w-[90rem] flex-col items-center gap-[clamp(2.5rem,4.5vw,3.8125rem)] px-[clamp(1.25rem,4.23vw,6rem)] py-[clamp(3rem,5vw,4.875rem)]">
        <motion.h2
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          variants={titleContainer}
          className="text-center text-[clamp(2rem,1.5rem_+_1.2vw,3rem)] leading-[1.125] font-semibold tracking-[-0.02em] text-black"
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

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={cardsContainer}
          className="grid w-full max-w-[75.6875rem] grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {points.map((point) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={point.title}
                variants={cardReveal}
                className="flex h-full flex-col gap-3 rounded-2xl bg-white p-6"
              >
                <div className="flex size-10 items-center justify-center rounded bg-blue-50 text-blue-400">
                  <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="text-[16px] leading-6 font-semibold tracking-[-0.02em] text-black">
                  {point.title}
                </h3>
                <p className="text-[12px] leading-5 font-medium tracking-[-0.02em] text-grey-300">
                  {point.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
