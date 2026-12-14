"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { ease } from "./landingMotion";

const titleText = "Built for how African businesses really work";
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
    transition: { staggerChildren: 0.14, delayChildren: 0.15 },
  },
};

const cardReveal: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease },
  },
};

const cards = [
  {
    title: "Micro businesses",
    description:
      "Market traders, food sellers, barbers, mechanics and small shops with 1 to 5 people and few formal records.",
    image:
      "/images/landingPages/am%20african%20woman%20who%20is%20a%20foodstuffs%20vendor%20in%20her%20shop.png",
    alt: "Foodstuffs vendor in her shop",
  },
  {
    title: "Growing SMEs",
    description:
      "Retailers, restaurants, distributors and pharmacies with Excel files, bank statements, staff and more transactions.",
    image:
      "/images/landingPages/a%20fashion%20designer%20in%20a%20shop%20with%20clothes%20while%20holding%20a%20phone%20and%20a%20tablet.png",
    alt: "Fashion designer in a shop holding a phone and tablet",
  },
  {
    title: "Accountants and consultants",
    description:
      "A portfolio view across clients with alert for falling revenue, shrinking margins and cash problems. Coming later.",
    image:
      "/images/landingPages/black%20man%20in%20an%20office%20operating%20a%20computer.png",
    alt: "Professional working on a computer in an office",
  },
];

export default function BuiltForSection() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section className="w-full bg-blue-50">
      <div className="mx-auto flex w-full max-w-[90rem] flex-col items-center gap-[clamp(2.5rem,4.5vw,3.8125rem)] px-[clamp(1.25rem,4.23vw,6rem)] py-[clamp(3.5rem,6vw,8.25rem)]">
        <motion.h2
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          variants={titleContainer}
          className="max-w-[68.625rem] text-center text-[clamp(1.75rem,1.35rem_+_1.2vw,2.5rem)] leading-[1.2] font-medium tracking-[-0.02em] text-black"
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
          className="grid w-full max-w-[68.625rem] grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {cards.map((card) => (
            <motion.article
              key={card.title}
              variants={cardReveal}
              className="flex h-full flex-col overflow-hidden rounded-lg border border-blue-500 bg-white"
            >
              <div className="relative aspect-[350/208] w-full overflow-hidden bg-[#D9D9D9]">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 350px, (min-width: 768px) 50vw, 100vw"
                />
              </div>

              <div className="flex flex-1 flex-col gap-2 px-6 pt-5 pb-7">
                <h3 className="text-[18px] leading-7 font-medium tracking-[-0.02em] text-black">
                  {card.title}
                </h3>
                <p className="text-[14px] leading-5 font-normal tracking-[-0.02em] text-grey-400">
                  {card.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
