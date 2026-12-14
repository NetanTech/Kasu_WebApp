"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { ease } from "./landingMotion";

const titleText = "Start free. Grow into more";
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

type Plan = {
  name: string;
  price: string;
  period?: string;
  audience: string;
  features: string[];
  cta: string;
  href: string;
  featured?: boolean;
};

const plans: Plan[] = [
  {
    name: "Free",
    price: "₦0",
    audience: "For micro businesses and trials",
    features: ["Upload your records", "Core dashboard", "Basic questions"],
    cta: "Get started free",
    href: "/signup",
  },
  {
    name: "Starter",
    price: "₦5k–₦7.5k",
    period: "/ month",
    audience: "For small businesses",
    features: ["Profit and cash views", "Expenses and sales", "Ask Kasu"],
    cta: "Choose Starter",
    href: "/signup",
  },
  {
    name: "Growth",
    price: "₦15k–₦25k",
    period: "/ month",
    audience: "For growing SMEs",
    features: [
      "Inventory and customers",
      "Weekly business brief",
      "Business health score",
    ],
    cta: "Start Growth",
    href: "/signup",
    featured: true,
  },
  {
    name: "Larger SMEs",
    price: "₦50k–₦75k",
    period: "/ month",
    audience: "For larger SMEs",
    features: ["Higher data volumes", "Team access", "Priority support"],
    cta: "Talk to us",
    href: "mailto:hello@usekasu.com",
  },
];

export default function PricingSection() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section className="w-full bg-white">
      <div className="mx-auto flex w-full max-w-[90rem] flex-col items-center gap-8 px-[clamp(1.25rem,4.23vw,6rem)] py-[clamp(3rem,5.2vw,5.625rem)]">
        <div className="flex w-full max-w-[37rem] flex-col items-center gap-4">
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

          <p className="text-center text-[16px] leading-6 font-normal tracking-[-0.02em] text-grey-300">
            Early pricing, to be confirmed as we test with real businesses.
          </p>
        </div>

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={cardsContainer}
          className="grid w-full max-w-[74.5rem] grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={cardReveal}
              className={[
                "flex min-h-[19.5rem] flex-col rounded-2xl border-[1.5px] border-[#E7E7E7] p-6",
                plan.featured
                  ? "bg-[linear-gradient(180deg,rgba(34,26,118,0.20)_0%,#F8F3F3_100%)] shadow-[0_14px_22px_-9px_rgba(16,25,40,0.14),0_0_3px_-1px_rgba(16,25,40,0.04)]"
                  : "bg-white",
              ].join(" ")}
            >
              <div className="flex flex-1 flex-col gap-6">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-3">
                    <p className="text-[16px] leading-6 font-semibold tracking-[-0.02em] text-black">
                      {plan.name}
                    </p>

                    <div className="flex flex-col gap-4">
                      <div className="flex items-end gap-2">
                        <p className="text-[24px] leading-9 font-semibold tracking-[-0.02em] text-black">
                          {plan.price}
                        </p>
                        {plan.period ? (
                          <span className="pb-1 text-[12px] leading-5 font-normal tracking-[-0.02em] text-grey-300">
                            {plan.period}
                          </span>
                        ) : null}
                      </div>

                      <p className="text-[12px] leading-4 font-normal text-grey-500">
                        {plan.audience}
                      </p>
                    </div>
                  </div>

                  <ul className="flex flex-col gap-[9px]">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="text-[12px] leading-4 font-normal text-grey-300"
                      >
                        • {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={plan.href}
                  className={[
                    "mt-auto inline-flex min-h-12 w-full items-center justify-center rounded-lg border px-6 py-3 text-center text-[16px] leading-6 font-medium tracking-[-0.02em] transition-colors duration-150 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500",
                    plan.featured
                      ? "border-blue-500 bg-blue-500 text-white hover:bg-blue-400"
                      : "border-blue-500 bg-white text-blue-500 hover:bg-blue-50",
                  ].join(" ")}
                >
                  {plan.cta}
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <p className="text-center text-[12px] leading-5 font-normal tracking-[-0.02em] text-grey-300">
          Accountant plans and institution or API access are priced
          individually.
        </p>
      </div>
    </section>
  );
}
