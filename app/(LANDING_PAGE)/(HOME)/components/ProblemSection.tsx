"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { blurSoft, ease } from "./landingMotion";

const headingText =
  "You know you sold a lot. Do you know if you made money?";
const headingWords = headingText.split(" ");

const wordReveal: Variants = {
  hidden: { opacity: 0, y: 14, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease },
  },
};

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const imageReveal: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease, delay: 0.15 },
  },
};

export default function ProblemSection() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section className="w-full bg-white">
      <div className="mx-auto flex w-full max-w-[90rem] flex-col items-center gap-10 px-[clamp(1.25rem,4.23vw,6rem)] py-[clamp(3rem,5.2vw,5.625rem)] lg:flex-row lg:items-center lg:gap-[clamp(2rem,4.5vw,3.625rem)]">
        {/* Copy */}
        <div className="flex w-full max-w-[28.8125rem] flex-col gap-6 lg:shrink-0">
          <motion.h2
            initial={reduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.35 }}
            variants={container}
            className="text-[clamp(1.75rem,1.35rem_+_1.2vw,2.5rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-black"
          >
            {headingWords.map((word, index) => (
              <motion.span
                key={`${word}-${index}`}
                variants={wordReveal}
                className="mr-[0.25em] inline-block"
              >
                {word}
              </motion.span>
            ))}
          </motion.h2>

          <motion.p
            initial={reduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.35 }}
            variants={blurSoft}
            className="text-[clamp(1rem,0.9rem_+_0.35vw,1.25rem)] leading-[1.4] font-normal tracking-[-0.02em] text-grey-300"
          >
            Most small businesses have data, but it is scattered, handwritten or
            inconsistent. So the important questions go unanswered.
          </motion.p>
        </div>

        {/* Visual */}
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={imageReveal}
          className="relative aspect-[569/383] w-full max-w-[35.5625rem] overflow-hidden rounded-[10px] border border-blue-300 bg-blue-50 shadow-[0_10px_18px_-2px_rgba(16,25,40,0.07)] lg:max-w-none lg:flex-1"
        >
          <Image
            src="/images/landingPages/woman%20operating%20a%20laptop%20while%20in%20a%20warehouse%20surrounded%20by%20cartons.png"
            alt="Business owner reviewing records on a laptop in a warehouse"
            fill
            className="object-cover opacity-90"
            sizes="(min-width: 1024px) 569px, 100vw"
          />
        </motion.div>
      </div>
    </section>
  );
}
