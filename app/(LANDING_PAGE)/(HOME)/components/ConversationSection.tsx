"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { ChevronLeft, ChevronRight, Lock, Plus, RefreshCcw, Share } from "lucide-react";
import { useIsomorphicLayoutEffect } from "@/app/lib/hooks/useIsomorphicLayoutEffect";
import { ease } from "./landingMotion";

const MOCK_WIDTH = 1024;
const MOCK_HEIGHT = 800;

const titleText = "A conversation, not a spreadsheet";
const titleWords = titleText.split(" ");

const aiReplyText =
  "Revenue is ₦4.58M (-9.0%) and estimated net profit is ₦-419,200 (+100.8%). Gross margin moved from 8.1% to 6.1%. Operating expenses changed +13.7%.";
const aiReplyWords = aiReplyText.split(" ");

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

const chatContainer: Variants = {
  hidden: {},
  show: {},
};

const bubbleReveal: Variants = {
  hidden: { opacity: 0, filter: "blur(8px)" },
  show: {
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease, delay: 0.2 },
  },
};

const avatarReveal: Variants = {
  hidden: { opacity: 0, filter: "blur(8px)" },
  show: {
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.4, ease, delay: 0.7 },
  },
};

const replyWordsContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.03, delayChildren: 0.85 },
  },
};

const replyWord: Variants = {
  hidden: { opacity: 0, filter: "blur(8px)" },
  show: {
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.35, ease },
  },
};

const cardReveal: Variants = {
  hidden: { opacity: 0, filter: "blur(12px)" },
  show: {
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease, delay: 2.2 },
  },
};

function BrowserMock({
  playKey,
  onReplay,
  shouldPlay,
  reduceMotion,
}: {
  playKey: number;
  onReplay: () => void;
  shouldPlay: boolean;
  reduceMotion: boolean;
}) {
  return (
    <div
      className="flex h-full w-full flex-col overflow-hidden rounded-[16px] border border-black/10 bg-white shadow-[0_100px_80px_0_rgba(0,0,0,0.07),0_41.778px_33.422px_0_rgba(0,0,0,0.05),0_22.336px_17.869px_0_rgba(0,0,0,0.04),0_12.522px_10.017px_0_rgba(0,0,0,0.04),0_6.65px_5.32px_0_rgba(0,0,0,0.03),0_2.767px_2.214px_0_rgba(0,0,0,0.02)]"
      style={{ width: MOCK_WIDTH, height: MOCK_HEIGHT }}
    >
      {/* Top bar */}
      <div className="flex h-14 shrink-0 items-center justify-between bg-white px-6">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="size-3 rounded-full bg-[#ED6A5E]" />
            <span className="size-3 rounded-full bg-[#F4BF4F]" />
            <span className="size-3 rounded-full bg-[#61C554]" />
          </div>
          <div className="flex items-center gap-3 text-[#8C8C8C]">
            <ChevronLeft size={20} strokeWidth={1.8} aria-hidden="true" />
            <ChevronRight
              size={20}
              strokeWidth={1.8}
              className="opacity-30"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="flex h-7 w-[480px] items-center gap-2 rounded-lg bg-[#F1F1F1] px-2">
          <div className="flex flex-1 items-center justify-center gap-1">
            <Lock size={12} className="text-[#8C8C8C]" aria-hidden="true" />
            <span className="font-[Inter,ui-sans-serif,system-ui,sans-serif] text-[13px] leading-none text-[#151515]">
              Kasu.com
            </span>
          </div>
          <button
            type="button"
            onClick={onReplay}
            aria-label="Replay animation"
            className="inline-flex size-5 items-center justify-center rounded text-[#8C8C8C] transition-colors hover:bg-black/5 hover:text-[#555] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            <RefreshCcw size={14} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-5 text-[#8C8C8C]">
          <Share size={20} strokeWidth={1.6} aria-hidden="true" />
          <Plus size={20} strokeWidth={1.6} aria-hidden="true" />
        </div>
      </div>

      <div className="h-px w-full bg-black/10" />

      {/* Content */}
      <div className="flex flex-1 items-start justify-center overflow-hidden bg-white px-8 pt-10">
        <motion.div
          key={playKey}
          initial={reduceMotion ? false : "hidden"}
          animate={shouldPlay ? "show" : "hidden"}
          variants={chatContainer}
          className="flex w-[758px] flex-col items-end gap-9"
        >
          {/* User message */}
          <motion.div
            variants={bubbleReveal}
            className="flex w-[229px] items-center justify-end rounded-[10px_10px_0_10px] bg-blue-500 px-[14px] py-[14px]"
          >
            <p className="w-[197px] text-center text-[14px] leading-5 font-medium tracking-[-0.02em] text-blue-50">
              How did my business perform?
            </p>
          </motion.div>

          {/* AI reply */}
          <motion.div variants={{ hidden: {}, show: {} }} className="flex w-full flex-col items-start gap-4">
            <motion.div variants={{ hidden: {}, show: {} }} className="flex w-full items-start gap-[6px]">
              <motion.div
                variants={avatarReveal}
                className="flex size-6 shrink-0 items-center justify-center rounded-full border-[1.5px] border-white bg-[#F9F9F9]"
              >
                <span className="font-[Inter,ui-sans-serif,system-ui,sans-serif] text-[10px] leading-[18px] font-semibold text-[#101928]">
                  K
                </span>
              </motion.div>

              <motion.p
                variants={replyWordsContainer}
                className="w-[723px] text-[14px] leading-5 font-normal tracking-[-0.02em] text-black"
              >
                {aiReplyWords.map((word, index) => (
                  <motion.span
                    key={`${word}-${index}`}
                    variants={replyWord}
                    className="mr-[0.28em] inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.p>
            </motion.div>

            {/* Analysis card */}
            <motion.div variants={cardReveal} className="pl-[30px]">
              <div className="relative flex min-h-[468px] w-[682px] flex-col rounded-[20px] border border-[#E7E7E7] bg-white px-[30px] pt-[25px] pb-[28px]">
                <div className="pointer-events-none absolute top-[113px] right-[28px] h-[221px] w-[624px] rounded-[10px] border border-[#E7E7E7] bg-[#F9F9F9]" />

                <div className="relative flex w-[624px] flex-col items-center">
                  <div className="flex w-full flex-col items-end gap-4">
                    <div className="flex w-full flex-col items-start gap-[21px]">
                      <div className="flex w-full flex-col items-start gap-6">
                        <div className="flex w-full items-center justify-between">
                          <p className="text-[16px] leading-6 font-normal tracking-[-0.02em] text-grey-400">
                            KASU analysis
                          </p>
                          <span className="inline-flex h-6 items-center justify-center rounded-[10px] bg-[#E7F5EC] px-3">
                            <span className="text-center text-[10px] leading-[18px] font-normal tracking-[-0.02em] text-[#0E8938]">
                              High confidence
                            </span>
                          </span>
                        </div>

                        <p className="self-stretch text-[14px] leading-5 font-medium tracking-[-0.02em] text-black">
                          Your estimated net profit grew only 2.1%, even though
                          revenue increased 12.4%.
                        </p>
                      </div>

                      {/* 2x2 grid */}
                      <div className="grid w-[624px] grid-cols-2 ">
                        <div className="flex min-h-[110px] flex-col gap-[6px] border-r border-b border-[#E7E7E7] py-4 px-6">
                          <p className="text-[12px] leading-5 font-normal tracking-[-0.02em] text-grey-400">
                            WHAT HAPPENED
                          </p>
                          <p className="text-[12px] leading-5 font-normal tracking-[-0.02em] text-black">
                            Your gross margin fell from 28.1% to 25.3%.
                          </p>
                        </div>
                        <div className="flex min-h-[110px] flex-col gap-[6px] border-b border-[#E7E7E7] py-4 px-6">
                          <p className="text-[12px] leading-5 font-normal tracking-[-0.02em] text-grey-400">
                            WHAT HAPPENED
                          </p>
                          <p className="text-[12px] leading-5 font-normal tracking-[-0.02em] text-black">
                            Rice purchase costs rose 21%, while its selling
                            price rose only 8%.
                          </p>
                        </div>
                        <div className="flex min-h-[110px] flex-col gap-[6px] border-r border-[#E7E7E7] py-4 px-6">
                          <p className="text-[12px] leading-5 font-normal tracking-[-0.02em] text-grey-400">
                            EVIDENCE
                          </p>
                          <p className="text-[12px] leading-5 font-normal tracking-[-0.02em] text-black">
                            Average cost moved from ₦160,000 to ₦193,600 per bag
                            across 3 purchases.
                          </p>
                        </div>
                        <div className="flex min-h-[110px] flex-col gap-[6px] py-4 px-6">
                          <p className="text-[12px] leading-5 font-normal tracking-[-0.02em] text-grey-400">
                            WHAT TO CONSIDER
                          </p>
                          <p className="text-[12px] leading-5 font-normal tracking-[-0.02em] text-black">
                            Review supplier prices before your next order and
                            assess a measured price adjustment.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Potential impact */}
                    <div className="flex min-h-[63px] w-full items-center self-stretch rounded-[10px] bg-[rgba(15,151,61,0.11)] px-4 py-4">
                      <p className="flex w-[551px] flex-col justify-center text-[12px] leading-5 tracking-[-0.02em] text-[#0E8938]">
                        <span className="font-medium">Potential impact </span>
                        <span className="font-normal">
                          A 4% price adjustment could recover approximately
                          ₦168,000 in monthly gross profit, assuming demand
                          remains stable.
                        </span>
                      </p>
                    </div>
                  </div>

                  <p className="mt-2 flex h-[25px] w-full items-center self-stretch text-[10px] leading-[18px] font-normal tracking-[-0.02em] text-grey-300">
                    Recommendation, not financial advice. Review material
                    decisions with a qualified professional.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default function ConversationSection() {
  const reduceMotion = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [replayKey, setReplayKey] = useState(0);
  const [scale, setScale] = useState(0);
  const started = inView || replayKey > 0;

  const replay = () => {
    setReplayKey((k) => k + 1);
  };

  useIsomorphicLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const updateScale = () => {
      setScale(viewport.getBoundingClientRect().width / MOCK_WIDTH);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-[#F9F9F9]">
      <div className="mx-auto flex w-full max-w-[90rem] flex-col items-center gap-[clamp(2rem,4.5vw,3.8125rem)] px-[clamp(1.25rem,4.23vw,6rem)] py-[clamp(3rem,5.2vw,5.4375rem)]">
        <motion.h2
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          variants={titleContainer}
          className="max-w-[49.875rem] text-center text-[clamp(1.75rem,1.35rem_+_1.2vw,2.25rem)] leading-[1.22] font-semibold tracking-[-0.02em] text-black"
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

        <div className="w-full max-w-[64rem]">
          <div
            ref={viewportRef}
            aria-label="Preview of a KASU conversation"
            role="img"
            className="relative w-full overflow-hidden"
            style={{ aspectRatio: `${MOCK_WIDTH} / ${MOCK_HEIGHT}` }}
          >
            <div
              className="absolute top-0 left-0 origin-top-left"
              style={{
                width: MOCK_WIDTH,
                height: MOCK_HEIGHT,
                transform: `scale(${scale})`,
                visibility: scale > 0 ? "visible" : "hidden",
              }}
            >
              <BrowserMock
                playKey={replayKey}
                onReplay={replay}
                shouldPlay={started}
                reduceMotion={reduceMotion}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
