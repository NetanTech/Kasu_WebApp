"use client";

import React, { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
  type Variants,
} from "motion/react";
import Logo from "@/app/components/ui/Logo";
import Button from "@/app/components/ui/Button";

const ease = [0.22, 1, 0.26, 1] as [number, number, number, number];

const navItems = [
  {
    title: "Product",
    href: "#product",
  },
  {
    title: "How it works",
    href: "#how-it-works",
  },
  {
    title: "Intelligence",
    href: "#intelligence",
  },
  {
    title: "Trust & Evidence",
    href: "#trust-and-evidence",
  },
  {
    title: "Weekly brief",
    href: "#weekly-brief",
  },
];

type HeaderProps = {
  heroRef: React.RefObject<HTMLDivElement | null>;
};

const navContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.05, delayChildren: 0.3 },
  },
};

const authContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06, delayChildren: 0.55 },
  },
};

const clipMask: Variants = {
  hidden: {},
  show: {},
};

const clipItem: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.5, ease } },
};

const ctaItem: Variants = {
  hidden: { opacity: 0, scale: 0.98 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease },
  },
};

const topLineVariants: Variants = {
  closed: { y: -6, rotate: 0 },
  open: { y: 0, rotate: 45, transition: { duration: 0.35, ease, delay: 0.05 } },
};

const middleLineVariants: Variants = {
  closed: {
    opacity: 1,
    scaleX: 1,
    transition: { duration: 0.2, ease, delay: 0.15 },
  },
  open: {
    opacity: 0,
    scaleX: 0.2,
    transition: { duration: 0.15, ease: "easeOut" },
  },
};

const bottomLineVariants: Variants = {
  closed: { y: 6, rotate: 0 },
  open: { y: 0, rotate: -45, transition: { duration: 0.35, ease, delay: 0.05 } },
};

const menuLine =
  "absolute left-0 top-1/2 -mt-[0.75px] h-[1.5px] w-6 rounded-full bg-current";

const Header = ({ heroRef }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 1],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.9)"],
  );

  useEffect(() => {
    if (!isMenuOpen) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    return () => {
      root.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  return (
    <motion.div
      style={{ backgroundColor }}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease, delay: 0.1 }}
      className="sticky z-50 top-0 w-full"
    >
      <div className="relative w-full ">
        {/* Header */}
        <motion.section className="relative z-20 w-full bg-transparent">
          <div className="flex items-center justify-between w-full h-20 px-4  xl:max-w-300 2xl:max-w-400 lg:mx-auto">
            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, filter: "blur(8px)" }
              }
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease, delay: 0.15 }}
            >
              <Logo href="/dashboard" />
            </motion.div>

            {/* Desktop Navigation */}
            <motion.nav
              initial="hidden"
              animate="show"
              variants={navContainer}
              className="hidden lg:flex items-center gap-8"
            >
              {navItems.map((item) => (
                <motion.div
                  key={item.href}
                  variants={clipMask}
                  className="overflow-hidden py-[2px] -my-[2px]"
                >
                  <motion.a
                    href={item.href}
                    variants={clipItem}
                    className="block body-medium-semibold text-grey-900"
                  >
                    {item.title}
                  </motion.a>
                </motion.div>
              ))}
            </motion.nav>

            {/* Desktop Auth */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={authContainer}
              className="hidden lg:flex items-center gap-6"
            >
              <motion.div
                variants={clipMask}
                className="overflow-hidden py-[2px] -my-[2px]"
              >
                <motion.a
                  href="/login"
                  variants={clipItem}
                  className="block body-medium-medium text-grey-500"
                >
                  Log in
                </motion.a>
              </motion.div>
              <motion.div variants={ctaItem}>
                <Button size="lg" variant="primary">
                  Try the demo
                </Button>
              </motion.div>
            </motion.div>

            {/* Mobile Toggle */}
            <motion.button
              initial={false}
              animate={isMenuOpen ? "open" : "closed"}
              whileTap={{ scale: 0.92 }}
              className="relative grid size-11 place-items-center rounded-full text-grey-900 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 lg:hidden"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              <span className="relative block h-6 w-6">
                <motion.span
                  variants={topLineVariants}
                  transition={{ duration: 0.35, ease }}
                  className={menuLine}
                />
                <motion.span
                  variants={middleLineVariants}
                  transition={{ duration: 0.35, ease }}
                  className={menuLine}
                />
                <motion.span
                  variants={bottomLineVariants}
                  transition={{ duration: 0.35, ease }}
                  className={menuLine}
                />
              </span>
            </motion.button>
          </div>
        </motion.section>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "calc(100dvh - 5rem)" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{
                height: { duration: 0.4, ease: [0.22, 1, 0.26, 1] },
                opacity: { duration: 0.25 },
              }}
              className="absolute top-full left-0 w-full h-[calc(100dvh-5rem)] bg-white overflow-y-auto overscroll-contain"
            >
              <motion.div
                initial="closed"
                animate="open"
                variants={{
                  closed: {},
                  open: {
                    transition: {
                      staggerChildren: 0.08,
                      delayChildren: 0.1,
                    },
                  },
                }}
                className="flex flex-col gap-6 p-6"
              >
                {navItems.map((item) => (
                  <motion.div
                    key={item.href}
                    className="overflow-hidden"
                    variants={{
                      closed: { y: "100%" },
                      open: { y: 0 },
                    }}
                    transition={{
                      duration: 0.5,
                      ease: [0.22, 1, 0.26, 1],
                    }}
                  >
                    <motion.a
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      variants={{
                        closed: { y: "100%" },
                        open: { y: 0 },
                      }}
                      transition={{
                        duration: 0.5,
                        ease: [0.22, 1, 0.26, 1],
                      }}
                      className="block body-medium-semibold text-[2rem] text-grey-900"
                    >
                      {item.title}
                    </motion.a>
                  </motion.div>
                ))}

                <div className="flex flex-col gap-4 pt-4 border-t border-[#e7e7e7]">
                  <a
                    href="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full text-center"
                  >
                    Log in
                  </a>
                  <Button size="lg" variant="primary">
                    Try the demo
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Header;
