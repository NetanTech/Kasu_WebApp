"use client";

import AmbientGlow from "../../components/AnimatedGlow";

type HeroSectionProps = {
  heroRef: React.RefObject<HTMLDivElement | null>;
};

export default function HeroSection({ heroRef }: HeroSectionProps) {
  return (
    <section
      ref={heroRef}
      className="min-h-screen h-full w-full relative  overflow-hidden"
    >
      <AmbientGlow
        className="h-full"
        intensity={200}
        cloudSpeed={300}
        waveSpeed={26}
        blur={10}
      >
        <div className="xl:max-w-300 2xl:max-w-400 flex flex-col items-center justify-center h-full mx-auto w-full">
          <div className="flex flex-col gap-5.725 py-8 px-6 items-center">
            <div className="flex items-center gap-6   text-3xl font-galdeano lg:text-5xl font-bold text-grey-800">
              <p>Your</p>
              <div className="text-yellow-800 py-3 px-8 relative">
                <div className="absolute top-0 left-0 w-full h-full bg-yellow-100 rotate-[6.54deg] rounded-lg" />
                <p className="relative z-10">AI</p>
              </div>
              <p>Business</p>
            </div>

            
          </div>
        </div>
      </AmbientGlow>
    </section>
  );
}
