"use client";

import type { CSSProperties } from "react";
import { motion, MotionValue, useTransform } from "framer-motion";

type HeroBackgroundProps = {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  reduceMotion: boolean;
};

/* =========================================================
   DREAMY STAR FIELD
   Deterministic coordinates + CSS GPU-composited animations
   (zero hydration mismatch, zero main-thread rAF overhead).
========================================================= */

const STARS = [
  { x: 5, y: 14, size: 2, delay: 0.2, duration: 3.8 },
  { x: 9, y: 31, size: 3, delay: 1.4, duration: 4.4 },
  { x: 15, y: 18, size: 2, delay: 2.1, duration: 3.5 },
  { x: 18, y: 58, size: 2, delay: 0.8, duration: 4.8 },
  { x: 23, y: 82, size: 3, delay: 2.4, duration: 4.1 },
  { x: 28, y: 35, size: 2, delay: 1.1, duration: 3.7 },
  { x: 33, y: 14, size: 2, delay: 0.5, duration: 4.5 },
  { x: 37, y: 68, size: 3, delay: 1.8, duration: 4.2 },
  { x: 42, y: 43, size: 2, delay: 2.7, duration: 3.9 },
  { x: 47, y: 9, size: 2, delay: 1.3, duration: 4.7 },
  { x: 52, y: 27, size: 3, delay: 0.4, duration: 3.6 },
  { x: 56, y: 76, size: 2, delay: 2.2, duration: 4.4 },
  { x: 61, y: 51, size: 2, delay: 0.9, duration: 4.1 },
  { x: 66, y: 15, size: 3, delay: 1.7, duration: 3.8 },
  { x: 70, y: 67, size: 2, delay: 2.8, duration: 4.6 },
  { x: 74, y: 36, size: 3, delay: 0.6, duration: 3.9 },
  { x: 79, y: 11, size: 2, delay: 1.9, duration: 4.3 },
  { x: 83, y: 57, size: 2, delay: 0.3, duration: 4.9 },
  { x: 88, y: 28, size: 3, delay: 2.5, duration: 3.7 },
  { x: 92, y: 73, size: 2, delay: 1.2, duration: 4.5 },
  { x: 96, y: 43, size: 2, delay: 2.9, duration: 4 },
];

const SPECIAL_STARS = [
  { x: 12, y: 45, delay: 0 },
  { x: 31, y: 52, delay: 1.5 },
  { x: 58, y: 19, delay: 0.8 },
  { x: 81, y: 42, delay: 2.1 },
  { x: 91, y: 20, delay: 1.2 },
];

export default function HeroBackground({
  mouseX,
  mouseY,
  reduceMotion,
}: HeroBackgroundProps) {
  const glowX = useTransform(mouseX, [-0.5, 0.5], [-24, 24]);
  const glowY = useTransform(mouseY, [-0.5, 0.5], [-18, 18]);

  const pinkX = useTransform(mouseX, [-0.5, 0.5], [20, -20]);
  const pinkY = useTransform(mouseY, [-0.5, 0.5], [14, -14]);

  const lavenderX = useTransform(glowX, (v) => -v * 0.55);
  const lavenderY = useTransform(glowY, (v) => -v * 0.45);

  const waveX = useTransform(mouseX, [-0.5, 0.5], [-12, 12]);
  const waveY = useTransform(mouseY, [-0.5, 0.5], [-7, 7]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* BASE DREAMY ATMOSPHERE */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_110%_85%_at_72%_4%,#70449b_0%,#4d2b73_28%,#332050_55%,#24143d_78%,#1b102f_100%)]" />

      {/* WARM PURPLE LIGHT */}
      <motion.div
        style={reduceMotion ? undefined : { x: glowX, y: glowY }}
        className="absolute -right-[12%] -top-[20%] h-[320px] w-[320px] rounded-full bg-fuchsia-400/20 blur-[65px] md:h-[620px] md:w-[620px] md:blur-[125px]"
      />

      {/* PINK WARMTH */}
      <motion.div
        style={reduceMotion ? undefined : { x: pinkX, y: pinkY }}
        className="absolute right-[3%] top-[20%] h-[280px] w-[280px] rounded-full bg-pink-400/16 blur-[65px] md:h-[480px] md:w-[480px] md:blur-[115px]"
      />

      {/* LEFT LAVENDER LIGHT */}
      <motion.div
        style={reduceMotion ? undefined : { x: lavenderX, y: lavenderY }}
        className="absolute -left-[20%] top-[18%] hidden h-[580px] w-[580px] rounded-full bg-violet-400/15 blur-[130px] sm:block"
      />

      {/* SOFT PINK LOWER ATMOSPHERE */}
      <div className="absolute bottom-[-20%] left-[20%] hidden h-[480px] w-[720px] rounded-full bg-fuchsia-500/10 blur-[140px] md:block" />

      {/* DREAMY WATER WAVES (CSS animated, desktop/tablet) */}
      <motion.div
        style={reduceMotion ? undefined : { x: waveX, y: waveY }}
        className="absolute inset-0 hidden sm:block"
      >
        <div
          className={`absolute -right-[14%] top-[22%] h-[270px] w-[70%] rounded-[50%] bg-gradient-to-r from-transparent via-fuchsia-400/[0.045] to-purple-300/[0.08] blur-[14px] ${reduceMotion ? "" : "animate-wave-drift"}`}
        />

        <div
          className={`absolute -right-[10%] top-[29%] h-[190px] w-[64%] rounded-[50%] bg-gradient-to-r from-transparent via-pink-300/[0.055] to-fuchsia-300/[0.08] blur-[18px] ${reduceMotion ? "" : "animate-wave-drift-reverse"}`}
        />

        <div
          className={`absolute -right-[8%] top-[34%] h-[160px] w-[58%] rounded-[50%] border-t border-fuchsia-200/20 shadow-[0_-10px_35px_rgba(244,114,182,0.08)] ${reduceMotion ? "" : "animate-wave-drift"}`}
        />

        <div
          className={`absolute -right-[18%] top-[39%] h-[260px] w-[72%] rounded-[50%] bg-purple-400/[0.035] blur-[20px] ${reduceMotion ? "" : "animate-wave-drift-reverse"}`}
        />

        <div
          className={`absolute -left-[18%] top-[55%] h-[180px] w-[48%] rounded-[50%] bg-fuchsia-300/[0.035] blur-[18px] ${reduceMotion ? "" : "animate-wave-drift"}`}
        />
      </motion.div>

      {/* FLOATING MAGIC LIGHT */}
      <motion.div
        style={reduceMotion ? undefined : { x: glowX, y: glowY }}
        className={`absolute left-[41%] top-[25%] h-7 w-7 rounded-full bg-fuchsia-200/70 shadow-[0_0_35px_12px_rgba(244,114,182,0.18)] blur-[1px] ${reduceMotion ? "" : "animate-dreamy-float"}`}
      />

      {/* STARS — pure CSS animations */}
      {STARS.map((star, index) => (
        <span
          key={`star-${index}`}
          className={`absolute rounded-full bg-purple-100 shadow-[0_0_9px_3px_rgba(233,213,255,0.28)] ${index % 2 === 1 ? "hidden sm:block" : ""} ${reduceMotion ? "opacity-45" : "animate-twinkle"}`}
          style={
            {
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
              "--twinkle-duration": `${star.duration}s`,
              "--twinkle-delay": `${star.delay}s`,
            } as CSSProperties
          }
        />
      ))}

      {/* SPECIAL 4-POINT FAIRY STARS */}
      {SPECIAL_STARS.map((star, index) => (
        <span
          key={`special-${index}`}
          className={`absolute h-2 w-2 rotate-45 bg-fuchsia-100/80 shadow-[0_0_14px_4px_rgba(244,114,182,0.35)] ${reduceMotion ? "opacity-50" : "animate-twinkle-diamond"}`}
          style={
            {
              left: `${star.x}%`,
              top: `${star.y}%`,
              "--twinkle-delay": `${star.delay}s`,
            } as CSSProperties
          }
        />
      ))}

      {/* TINY WARM PARTICLES */}
      <span
        className={`absolute left-[68%] top-[31%] h-1 w-1 rounded-full bg-pink-200 shadow-[0_0_12px_4px_rgba(244,114,182,0.35)] ${reduceMotion ? "opacity-60" : "animate-twinkle"}`}
      />

      <span
        className={`absolute left-[76%] top-[60%] h-1.5 w-1.5 rounded-full bg-purple-100 shadow-[0_0_12px_4px_rgba(192,132,252,0.3)] ${reduceMotion ? "opacity-60" : "animate-twinkle"}`}
        style={{ "--twinkle-delay": "1s" } as CSSProperties}
      />

      {/* VERY SOFT VIGNETTE */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(18,9,34,0.18)_100%)]" />
    </div>
  );
}
