"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { ease, blurSoft } from "./landingMotion";

const titleText = "See your business clearly";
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

export default function FinalCtaSection() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section className="w-full bg-[linear-gradient(92deg,#221A76_1.54%,#221A76_46.04%,#3F30DC_97.38%)]">
      <div className="mx-auto flex w-full max-w-[90rem] flex-col items-center px-[clamp(1.25rem,4.23vw,6rem)] py-[clamp(4rem,7vw,7.25rem)]">
        <div className="flex w-full max-w-[58.5rem] flex-col items-center gap-8">
          <div className="flex w-full flex-col items-center gap-4">
            <motion.h2
              initial={reduceMotion ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, amount: 0.5 }}
              variants={titleContainer}
              className="text-center text-[clamp(2rem,1.5rem_+_1.2vw,3rem)] leading-[1.125] font-semibold tracking-[-0.02em] text-white"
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
              className="max-w-[44rem] text-center text-[16px] leading-6 font-normal tracking-[-0.02em] text-white"
            >
              Explore a working KASU with sample data and ask it your own
              questions.
            </motion.p>
          </div>

          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            variants={blurSoft}
          >
            <Link
              href="/login"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-white px-6 py-3 text-[16px] leading-6 font-medium tracking-[-0.02em] text-blue-500 transition-colors duration-150 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Try the demo
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
