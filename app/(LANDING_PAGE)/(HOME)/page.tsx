"use client";
import { MotionConfig } from "motion/react";
import Header from "../components/Header";
import HeroSection from "./components/HeroSection";
import { useRef } from "react";

export default function Home() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F4F4F4] w-full">
        <Header heroRef={heroRef} />
        <div className="">
          <HeroSection heroRef={heroRef} />
        </div>
        <div
          id="how-it-works"
          className="h-svh w-full relative overflow-hidden scroll-mt-20"
        ></div>
      </div>
    </MotionConfig>
  );
}
