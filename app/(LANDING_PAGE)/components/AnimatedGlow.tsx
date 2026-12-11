"use client";

import React, { useEffect, useRef, useState } from "react";
import clsx from "clsx";

export interface AmbientGlowProps {
  /** [blue, lightBlue, warm, base, accent?] used for the sky, clouds and the V. */
  colors?: string[];
  /** Strength of the V fill. 0.8 to 1.3 works well. */
  vOpacity?: number;
  /** Blur of the V layers in px. Higher = smoother, lower = crisper steps. */
  vBlur?: number;
  /** Overall strength of the clouds. */
  intensity?: number;
  /** Seconds for one drift of the clouds. Lower is faster. */
  cloudSpeed?: number;
  /** Seconds for one full V morph cycle. Lower is faster. */
  waveSpeed?: number;
  /** Blur radius of the clouds in px. */
  blur?: number;
  /** Height of the V band as a % of the section. */
  waveHeight?: number;
  /** Cursor parallax on/off. */
  interactive?: boolean;
  /** How far (px) the clouds follow the cursor. */
  pointerStrength?: number;
  children?: React.ReactNode;
  className?: string;
}

/* The V is a stack of nested V shapes, each one faint. Where many overlap
   (low and toward the corners) the color builds up; near the top edge of the
   V only a few overlap, so it fades out. A blur then removes any visible
   steps, which is what gives a smooth V with no grid. */
const LAYERS = 14;
const tail = " L1440 500 L0 500 Z";

const vPath = (armL: number, apexX: number, apexY: number, armR: number) =>
  `M0 ${Math.round(armL)} L${Math.round(apexX)} ${Math.round(apexY)} L1440 ${Math.round(armR)}`;

const SPLINES = "0.45 0 0.55 1; 0.45 0 0.55 1; 0.45 0 0.55 1";

// Every variant keeps the same M + L + L structure so the browser can morph it.
const V_LAYERS = Array.from({ length: LAYERS }, (_, i) => {
  const t = i / (LAYERS - 1);
  const arm = 30 + t * 260; // height of the two arms
  const apex = 240 + t * 230; // depth of the point
  return {
    d: vPath(arm, 720, apex, arm) + tail,
    values: [
      vPath(arm, 720, apex, arm),
      vPath(arm - 30, 520, apex + 18, arm + 22),
      vPath(arm + 22, 920, apex - 12, arm - 30),
      vPath(arm, 720, apex, arm),
    ]
      .map((p) => p + tail)
      .join(";"),
    phase: t, // used to ripple the motion through the layers
  };
});

export const AmbientGlow: React.FC<AmbientGlowProps> = ({
  colors = ["#CEE5F8", "#DCECF9", "#EDE6DF", "#F4F5F8"],
  vOpacity = 1,
  vBlur = 14,
  intensity = 1,
  cloudSpeed = 14,
  waveSpeed = 16,
  blur = 90,
  waveHeight = 62,
  interactive = true,
  pointerStrength = 45,
  children,
  className = "",
}) => {
  const [blue, lightBlue, warm, base, accent = blue] = colors;

  const sectionRef = useRef<HTMLElement>(null);
  const topLayerRef = useRef<HTMLDivElement>(null);
  const bottomLayerRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);

  // Respect the OS "reduce motion" setting (also covers SMIL V morphing)
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Cursor parallax: layers ease toward the pointer, no React re-renders
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !interactive || reduced) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;

    const tick = () => {
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;

      if (topLayerRef.current) {
        topLayerRef.current.style.transform = `translate3d(${
          current.x * pointerStrength
        }px, ${current.y * pointerStrength}px, 0)`;
      }
      if (bottomLayerRef.current) {
        bottomLayerRef.current.style.transform = `translate3d(${
          -current.x * pointerStrength * 1.8
        }px, ${-current.y * pointerStrength * 0.5}px, 0)`;
      }

      const settled =
        Math.abs(target.x - current.x) < 0.001 &&
        Math.abs(target.y - current.y) < 0.001;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      start();
    };

    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      start();
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, [interactive, reduced, pointerStrength]);

  // Per-layer opacity. Stacked, 14 of these build to roughly 90% at the bottom.
  const layerOpacity = Math.min(1, 0.16 * vOpacity);

  // Palette order from the top of the V down: lightBlue, blue, then warm,
  // the same three colors the old waves used.
  const layerFill = (t: number) =>
    t < 0.4 ? lightBlue : t < 0.75 ? blue : warm;

  return (
    <section
      ref={sectionRef}
      className={clsx(
        "ambient-glow relative isolate w-full min-h-[600px] overflow-hidden",
        className,
      )}
      style={
        {
          backgroundColor: base,
          backgroundImage: `
            radial-gradient(
              ellipse 85% 65% at 50% 0%,
              ${blue} 0%,
              ${lightBlue} 45%,
              transparent 100%
            ),
            linear-gradient(180deg, ${lightBlue} 0%, ${base} 100%)
          `,
          "--cloud-speed": `${cloudSpeed}s`,
          "--glow-intensity": intensity,
          "--glow-blur": `${blur}px`,
          "--wave-height": `${waveHeight}%`,
        } as React.CSSProperties
      }
    >
      {/* Top atmospheric clouds (parallax layer) */}
      <div
        ref={topLayerRef}
        className="pointer-events-none absolute -inset-[8%] will-change-transform"
      >
        <div
          className="ambient-cloud ambient-cloud-one"
          style={{
            background: `radial-gradient(ellipse, ${blue} 0%, transparent 70%)`,
          }}
        />
        <div
          className="ambient-cloud ambient-cloud-two"
          style={{
            background: `radial-gradient(ellipse, ${accent} 0%, transparent 70%)`,
          }}
        />
      </div>

      {/* Bottom clouds sit under the V and show through its soft top edge */}
      <div
        ref={bottomLayerRef}
        className="pointer-events-none absolute -inset-x-[10%] bottom-0 h-[75%] will-change-transform"
      >
        <div
          className="ambient-cloud ambient-bottom-a"
          style={{
            background: `radial-gradient(ellipse, ${warm} 0%, transparent 70%)`,
          }}
        />
        <div
          className="ambient-cloud ambient-bottom-b"
          style={{
            background: `radial-gradient(ellipse, ${accent} 0%, transparent 70%)`,
          }}
        />
        <div
          className="ambient-cloud ambient-bottom-c"
          style={{
            background: `radial-gradient(ellipse, ${lightBlue} 0%, transparent 70%)`,
          }}
        />
      </div>

      {/* The V */}
      <div className="ambient-waves pointer-events-none absolute inset-x-0 bottom-0">
        {/* Fills the inside of the V so the middle isn't empty */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(
              ellipse 55% 80% at 50% 100%,
              ${blue} 0%,
              transparent 75%
            )`,
            opacity: 0.7,
            filter: "blur(30px)",
          }}
        />

        <svg
          viewBox="0 0 1440 500"
          preserveAspectRatio="none"
          className="absolute"
          style={{
            left: "-4%",
            width: "108%",
            bottom: "-6%",
            height: "112%",
            filter: `blur(${vBlur}px)`,
          }}
          xmlns="http://www.w3.org/2000/svg"
        >
          {V_LAYERS.map((layer, i) => (
            <path
              key={i}
              d={layer.d}
              fill={layerFill(layer.phase)}
              opacity={layerOpacity}
            >
              {!reduced && (
                <animate
                  attributeName="d"
                  dur={`${waveSpeed}s`}
                  // Negative begin starts each layer partway through its cycle,
                  // so the motion ripples down through the V.
                  begin={`${(-layer.phase * waveSpeed * 0.45).toFixed(2)}s`}
                  repeatCount="indefinite"
                  calcMode="spline"
                  keySplines={SPLINES}
                  values={layer.values}
                />
              )}
            </path>
          ))}
        </svg>
      </div>

      {/* Foreground content */}
      {children && (
        <div className="relative z-10 flex min-h-[600px] w-full flex-col items-center justify-center p-6 sm:p-10">
          {children}
        </div>
      )}

      <style>{`
        .ambient-cloud {
          position: absolute;
          border-radius: 9999px;
          filter: blur(var(--glow-blur));
          will-change: transform, opacity;
        }

        /* ---------- Top clouds ---------- */
        .ambient-cloud-one {
          --o: min(1, calc(0.55 * var(--glow-intensity)));
          top: -15%; left: -10%; width: 70%; height: 70%;
          opacity: var(--o);
          animation: cloud-one var(--cloud-speed) ease-in-out infinite alternate;
        }
        .ambient-cloud-two {
          --o: min(1, calc(0.5 * var(--glow-intensity)));
          top: 0; right: -15%; width: 65%; height: 65%;
          opacity: var(--o);
          animation: cloud-two calc(var(--cloud-speed) * 1.25) ease-in-out infinite alternate;
        }

        /* ---------- Bottom clouds ---------- */
        .ambient-bottom-a {
          --o: min(1, calc(0.5 * var(--glow-intensity)));
          bottom: -45%; left: -10%; width: 60%; height: 95%;
          animation:
            bottom-a calc(var(--cloud-speed) * 0.7) ease-in-out infinite alternate,
            breathe calc(var(--cloud-speed) * 0.5) ease-in-out infinite alternate;
        }
        .ambient-bottom-b {
          --o: min(1, calc(0.55 * var(--glow-intensity)));
          bottom: -50%; right: -10%; width: 55%; height: 95%;
          animation:
            bottom-b calc(var(--cloud-speed) * 0.85) ease-in-out infinite alternate,
            breathe calc(var(--cloud-speed) * 0.65) ease-in-out infinite alternate-reverse;
        }
        .ambient-bottom-c {
          --o: min(1, calc(0.6 * var(--glow-intensity)));
          bottom: -55%; left: 22%; width: 50%; height: 85%;
          animation:
            bottom-c var(--cloud-speed) ease-in-out infinite alternate,
            breathe calc(var(--cloud-speed) * 0.55) ease-in-out infinite alternate;
        }

        .ambient-waves {
          height: var(--wave-height);
          min-height: 280px;
        }

        @keyframes cloud-one {
          from { transform: translate3d(-4%, 0, 0) scale(1); }
          to   { transform: translate3d(12%, 14%, 0) scale(1.2); }
        }
        @keyframes cloud-two {
          from { transform: translate3d(4%, 6%, 0) scale(1.1); }
          to   { transform: translate3d(-14%, -6%, 0) scale(0.92); }
        }

        @keyframes bottom-a {
          from { transform: translate3d(-10%, 4%, 0) scale(0.95); }
          to   { transform: translate3d(55%, -22%, 0) scale(1.3); }
        }
        @keyframes bottom-b {
          from { transform: translate3d(12%, -6%, 0) scale(1.2); }
          to   { transform: translate3d(-60%, 8%, 0) scale(0.9); }
        }
        @keyframes bottom-c {
          from { transform: translate3d(-40%, 10%, 0) scale(0.9); }
          to   { transform: translate3d(40%, -28%, 0) scale(1.35); }
        }

        /* Opacity dips to 55% of its target and back, so the glow pulses */
        @keyframes breathe {
          from { opacity: calc(var(--o) * 0.55); }
          to   { opacity: var(--o); }
        }

        @media (prefers-reduced-motion: reduce) {
          .ambient-cloud { animation: none !important; opacity: var(--o); }
        }
      `}</style>
    </section>
  );
};

export default AmbientGlow;