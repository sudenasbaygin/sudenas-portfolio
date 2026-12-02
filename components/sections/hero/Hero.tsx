"use client";

import { useRef, type MouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Palette,
  Cpu,
  ShieldCheck,
  BrainCircuit,
  FileText,
  Wand2,
  Server,
} from "lucide-react";

import HeroBackground from "@/components/sections/hero/HeroBackground";
import ProfileCard from "@/components/cards/Profilecard";
import { CV_EN_PATH } from "@/data/siteConfig";

/* =========================================================
   FOCUS AREAS
========================================================= */

const FOCUS_CHIPS = [
  {
    label: "Full-Stack Web",
    icon: Palette,
    hover:
      "hover:border-fuchsia-300/35 hover:bg-fuchsia-400/[0.08] hover:shadow-[0_0_25px_rgba(217,70,239,0.18)]",
    iconColor: "text-fuchsia-300",
  },
  {
    label: "Backend & APIs",
    icon: Server,
    hover:
      "hover:border-indigo-300/35 hover:bg-indigo-400/[0.08] hover:shadow-[0_0_25px_rgba(99,102,241,0.18)]",
    iconColor: "text-indigo-300",
  },
  {
    label: "Image Analysis & Data",
    icon: BrainCircuit,
    hover:
      "hover:border-pink-300/35 hover:bg-pink-400/[0.08] hover:shadow-[0_0_25px_rgba(244,114,182,0.18)]",
    iconColor: "text-pink-300",
  },
  {
    label: "Intelligent Systems",
    icon: Cpu,
    hover:
      "hover:border-violet-300/35 hover:bg-violet-400/[0.08] hover:shadow-[0_0_25px_rgba(139,92,246,0.18)]",
    iconColor: "text-violet-300",
  },
  {
    label: "Security",
    icon: ShieldCheck,
    hover:
      "hover:border-sky-300/35 hover:bg-sky-400/[0.08] hover:shadow-[0_0_25px_rgba(56,189,248,0.18)]",
    iconColor: "text-sky-300",
  },
];

const NAME = "Sudenas.";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);

  const mouseX = useSpring(rawMouseX, {
    stiffness: 60,
    damping: 20,
  });

  const mouseY = useSpring(rawMouseY, {
    stiffness: 60,
    damping: 20,
  });

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    if (reduceMotion) return;

    const rect = e.currentTarget.getBoundingClientRect();
    rawMouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawMouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    rawMouseX.set(0);
    rawMouseY.set(0);
  }

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.6], [0, -60]);
  const learnOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#0b0616] text-white"
    >
      {/* BACKGROUND */}
      <HeroBackground
        mouseX={mouseX}
        mouseY={mouseY}
        reduceMotion={!!reduceMotion}
      />

      {/* CONTENT */}
      <motion.div
        style={
          reduceMotion
            ? undefined
            : {
                opacity: contentOpacity,
                y: contentY,
              }
        }
        className="portfolio-container relative z-10 grid grid-cols-1 items-center gap-14 pb-24 pt-28 sm:pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-20 lg:pt-32"
      >
        {/* LEFT */}
        <motion.div
          initial={reduceMotion ? false : { y: 12 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          {/* GREETING */}
          <p className="text-2xl font-medium tracking-tight text-white/85 sm:text-3xl">
            Hi, I&apos;m
          </p>

          {/* NAME — single gradient across the full word */}
          <h1 className="relative -ml-1 mt-1 w-fit bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-6xl font-bold leading-[0.95] tracking-[-0.045em] text-transparent sm:text-7xl lg:text-[5.5rem]">
            {NAME}
          </h1>

          {/* subtle glow behind name */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-[75px] -z-10 h-20 w-72 rounded-full bg-fuchsia-500/10 blur-[60px]"
          />

          {/* DESCRIPTION */}
          <p className="mt-7 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
            Third-year Computer Engineering student at{" "}
            <span className="text-fuchsia-300/90">
              Sivas Cumhuriyet University.
            </span>{" "}
            I work on full-stack web applications, backend APIs, image dataset
            preparation, and intelligent systems — building practical software
            across internships, research, and team projects.
          </p>

          {/* CTA */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            {/* MAIN CTA */}
            <motion.a
              href="#projects"
              whileHover={
                reduceMotion
                  ? undefined
                  : {
                      scale: 1.035,
                      y: -2,
                    }
              }
              whileTap={
                reduceMotion
                  ? undefined
                  : {
                      scale: 0.97,
                    }
              }
              className="group relative inline-flex h-11 items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 px-6 text-sm font-medium text-white shadow-[0_10px_30px_-8px_rgba(217,70,239,0.55)] transition-shadow duration-300 hover:shadow-[0_15px_40px_-6px_rgba(217,70,239,0.7)]"
            >
              <Wand2 className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />

              View Projects

              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </motion.a>

            {/* SECONDARY CTA */}
            <motion.a
              href="#contact"
              whileHover={
                reduceMotion
                  ? undefined
                  : {
                      scale: 1.025,
                      y: -2,
                    }
              }
              whileTap={
                reduceMotion
                  ? undefined
                  : {
                      scale: 0.97,
                    }
              }
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.025] px-5 text-sm font-medium text-white/90 backdrop-blur-sm transition-all duration-300 hover:border-fuchsia-300/30 hover:bg-fuchsia-400/[0.06]"
            >
              Contact

              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </motion.a>

            {/* RESUME PDF CTA */}
            <motion.a
              href={CV_EN_PATH}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={
                reduceMotion
                  ? undefined
                  : {
                      scale: 1.025,
                      y: -2,
                    }
              }
              whileTap={
                reduceMotion
                  ? undefined
                  : {
                      scale: 0.97,
                    }
              }
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-purple-300/20 bg-purple-400/[0.08] px-5 text-sm font-medium text-purple-100 backdrop-blur-sm transition-all duration-300 hover:border-fuchsia-300/35 hover:bg-purple-400/[0.14]"
            >
              <FileText className="h-4 w-4 text-fuchsia-300" />
              Resume (PDF)
            </motion.a>
          </div>

          {/* FOCUS CHIPS */}
          <div className="mt-9 flex max-w-3xl flex-wrap items-center gap-2.5">
            {FOCUS_CHIPS.map(({ label, icon: Icon, hover, iconColor }) => (
              <div
                key={label}
                className={`group flex h-9 shrink-0 cursor-default items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3.5 text-xs font-medium text-white/70 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 ${hover}`}
              >
                <Icon
                  className={`h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110 ${iconColor}`}
                />

                {label}
              </div>
            ))}
          </div>

          {/* STATUS LINE */}
          <p className="mt-5 flex items-center gap-2 text-xs text-white/55">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Based in Sivas, Türkiye · Open to software development internships
            &amp; collaborations
          </p>
        </motion.div>

        {/* RIGHT / PROFILE */}
        <motion.div
          initial={reduceMotion ? false : { y: 14, scale: 0.98 }}
          animate={{ y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex justify-center lg:justify-end"
        >
          <ProfileCard reduceMotion={!!reduceMotion} />
        </motion.div>
      </motion.div>

      {/* SCROLL INDICATOR */}
      <motion.a
        href="#about"
        style={
          reduceMotion
            ? undefined
            : {
                opacity: learnOpacity,
              }
        }
        className="animate-dreamy-float absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-white/45 transition-colors hover:text-fuchsia-300/80 sm:flex"
      >
        <span>Scroll</span>

        <ArrowDown className="h-3.5 w-3.5" />
      </motion.a>
    </section>
  );
}
