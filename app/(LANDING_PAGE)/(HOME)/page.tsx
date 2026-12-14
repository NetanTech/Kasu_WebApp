"use client";
import { MotionConfig } from "motion/react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import HeroSection from "./components/HeroSection";
import ProblemSection from "./components/ProblemSection";
import HowItWorksSection from "./components/HowItWorksSection";
import IntelligenceSection from "./components/IntelligenceSection";
import ConversationSection from "./components/ConversationSection";
import RealGrowthSection from "./components/RealGrowthSection";
import BuiltForSection from "./components/BuiltForSection";
import InstitutionsSection from "./components/InstitutionsSection";
import DataTrustSection from "./components/DataTrustSection";
import PricingSection from "./components/PricingSection";
import FinalCtaSection from "./components/FinalCtaSection";
import { useRef } from "react";
import "lenis/dist/lenis.css";
import { LenisProvider } from "@/app/components/layout/LenisProvider";

export default function Home() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  return (
    <LenisProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#F4F4F4] w-full">
          <Header heroRef={heroRef} />
          <div className="">
            <HeroSection heroRef={heroRef} />
          </div>
          <ProblemSection />
          <HowItWorksSection />
          <IntelligenceSection />
          <ConversationSection />
          <RealGrowthSection />
          <BuiltForSection />
          <InstitutionsSection />
          <DataTrustSection />
          <PricingSection />
          <FinalCtaSection />
          <Footer />
        </div>
      </MotionConfig>
    </LenisProvider>
  );
}
