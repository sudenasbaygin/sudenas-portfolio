"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  Paintbrush,
  Sparkles,
  GraduationCap,
  Code2,
  Briefcase,
  FlaskConical,
  GitBranch,
  Waves,
  Anchor,
  Gamepad2,
  type LucideIcon,
} from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  timelineData,
  type TimelineColor,
  type TimelineIconName,
} from "@/data/timeline";
import { GITHUB_URL } from "@/data/siteConfig";

const iconMap: Record<TimelineIconName, LucideIcon> = {
  graduation: GraduationCap,
  code: Code2,
  briefcase: Briefcase,
  flask: FlaskConical,
  sparkles: Sparkles,
};

const colorMap: Record<
  TimelineColor,
  { text: string; bg: string; glow: string }
> = {
  purple: {
    text: "text-purple-400",
    bg: "bg-purple-400",
    glow: "shadow-purple-500/50",
  },
  pink: {
    text: "text-pink-400",
    bg: "bg-pink-400",
    glow: "shadow-pink-500/50",
  },
  cyan: {
    text: "text-cyan-400",
    bg: "bg-cyan-400",
    glow: "shadow-cyan-500/50",
  },
  yellow: {
    text: "text-yellow-400",
    bg: "bg-yellow-400",
    glow: "shadow-yellow-500/50",
  },
  emerald: {
    text: "text-emerald-400",
    bg: "bg-emerald-400",
    glow: "shadow-emerald-500/50",
  },
};

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const lightTop = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const lightOpacity = useTransform(
    scrollYProgress,
    [0, 0.06, 0.94, 1],
    [0.2, 1, 1, 0.35]
  );

  return (
    <section
      id="about"
      className="portfolio-section relative w-full scroll-mt-24 overflow-clip py-24 sm:py-28"
    >
      {/* Dreamy background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-[280px] w-[280px] rounded-full bg-purple-500/10 blur-[75px] md:h-[420px] md:w-[420px] md:blur-[130px]" />
        <div className="absolute right-[-10%] top-[35%] hidden h-[420px] w-[420px] rounded-full bg-pink-500/10 blur-[130px] sm:block" />
        <div className="absolute bottom-0 left-[35%] hidden h-[350px] w-[350px] rounded-full bg-cyan-400/5 blur-[120px] md:block" />
      </div>

      <div className="portfolio-container relative z-10">
        {/* HEADER */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl sm:mb-20"
        >
          <h2 className="text-4xl font-black tracking-tight text-white md:text-6xl">
            About &amp; Journey
          </h2>

          <div className="mt-4 flex items-center gap-2 text-sm font-semibold tracking-wide text-purple-300">
            <Sparkles size={15} className="text-pink-400" />
            Education, Internship &amp; Projects
          </div>

          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/65 md:text-xl">
            Started Computer Engineering at Kastamonu University in 2024 and
            transferred to Sivas Cumhuriyet University in 2025. Below is the
            timeline of my coursework, research, internship, and team builds.
          </p>
        </motion.div>

        {/* CONTENT */}
        <div className="grid grid-cols-1 items-stretch gap-16 lg:grid-cols-[minmax(0,1fr)_370px] lg:gap-20">
          {/* ================= TIMELINE ================= */}
          <div ref={containerRef} className="relative">
            {/* Base vertical track */}
            <div className="absolute bottom-2 left-[9px] top-2 w-px bg-white/10" />

            {/* Scroll-responsive energy line */}
            <motion.div
              aria-hidden="true"
              style={
                reduceMotion
                  ? { scaleY: 1, opacity: 0.75 }
                  : { scaleY: scrollYProgress, opacity: lightOpacity }
              }
              className="absolute bottom-2 left-[9px] top-2 w-px origin-top bg-gradient-to-b from-purple-500 via-pink-400 to-emerald-400 shadow-[0_0_15px_rgba(236,72,153,0.7)]"
            />

            {/* Moving glowing orb aligned to the vertical line */}
            {!reduceMotion && (
              <motion.div
                aria-hidden="true"
                style={{ top: lightTop, opacity: lightOpacity }}
                className="pointer-events-none absolute left-[9.5px] z-20 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_18px_4px_rgba(168,85,247,0.9)]"
              />
            )}

            <div className="space-y-16 sm:space-y-20">
              {timelineData.map((item) => {
                const Icon = iconMap[item.icon];
                const c = colorMap[item.color];

                return (
                  <motion.article
                    key={`${item.year}-${item.title}`}
                    initial={reduceMotion ? false : { opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.04,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group relative pl-12"
                  >
                    {/* Timeline node */}
                    <div
                      className={`absolute left-0 top-1 h-[19px] w-[19px] rounded-full border-[4px] border-[#211C35] ${c.bg} shadow-[0_0_18px] ${c.glow}`}
                    />

                    {/* Year */}
                    <div className="mb-2 flex items-center gap-3">
                      <span className={`text-sm font-bold ${c.text}`}>
                        {item.year}
                      </span>

                      <span className="h-px w-8 bg-white/10" />

                      <Icon size={16} className={`${c.text} opacity-80`} />
                    </div>

                    {/* Title */}
                    <h3 className="w-fit cursor-default text-2xl font-bold text-white transition-transform duration-300 group-hover:translate-x-1.5 md:text-3xl">
                      {item.title}
                    </h3>

                    {/* Subtitle */}
                    <p className="mt-1 text-sm font-medium text-white/55">
                      {item.subtitle}
                    </p>

                    {/* Story */}
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
                      {item.description}
                    </p>

                    {/* Progress light */}
                    <div
                      className={`mt-5 h-px w-20 ${c.bg} opacity-40 transition-all duration-500 group-hover:w-28 group-hover:opacity-70`}
                    />
                  </motion.article>
                );
              })}
            </div>
          </div>

          {/* ================= RIGHT: STICKY COLUMN ================= */}
          <aside className="relative h-full">
            <div className="sticky top-28 space-y-6">
              {/* HOBBIES */}
              <div className="px-2">
                <div className="mb-4 flex items-center gap-2">
                  <Sparkles size={14} className="text-fuchsia-300" />

                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/55">
                    Outside the Code
                  </span>
                </div>

                <div className="flex flex-wrap gap-x-6 gap-y-3">
                  <span className="flex items-center gap-2 text-sm text-white/70">
                    <Waves size={16} className="text-cyan-300" />
                    Swimming
                  </span>

                  <span className="flex items-center gap-2 text-sm text-white/70">
                    <Anchor size={16} className="text-pink-300" />
                    Diving
                  </span>

                  <span className="flex items-center gap-2 text-sm text-white/70">
                    <Gamepad2 size={16} className="text-purple-300" />
                    Games
                  </span>

                  <span className="flex items-center gap-2 text-sm text-white/70">
                    <Paintbrush size={16} className="text-yellow-300" />
                    Drawing
                  </span>
                </div>
              </div>

              {/* GITHUB CARD */}
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block cursor-pointer overflow-hidden rounded-[30px] border border-white/15 bg-white/[0.055] p-6 shadow-[0_25px_80px_-35px_rgba(168,85,247,.6)] backdrop-blur-lg transition-transform duration-300 hover:scale-[1.015] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300/60 md:backdrop-blur-xl"
              >
                {/* Dreamy glows (CSS animated) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-fuchsia-500 blur-3xl ${reduceMotion ? "opacity-15" : "animate-soft-glow"}`}
                />

                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-purple-500 blur-3xl ${reduceMotion ? "opacity-15" : "animate-soft-glow"}`}
                />

                <div className="relative">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-300">
                      <GitBranch size={14} />
                      GitHub Activity
                    </div>

                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_12px_4px_rgba(52,211,153,.5)]" />
                  </div>

                  <h3 className="text-2xl font-bold tracking-wide text-white">
                    Code &amp; Repositories
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    Public repositories, coursework, and recent commit activity.
                  </p>

                  <div className="mt-6 overflow-hidden rounded-2xl border border-white/15 bg-black/25 p-4 shadow-inner">
                    <Image
                      src="https://ghchart.rshah.org/c084fc/sudenasbaygin"
                      alt="Sudenas Baygın GitHub contribution chart"
                      width={663}
                      height={104}
                      loading="lazy"
                      unoptimized
                      className="h-auto w-full opacity-90 transition-all duration-300 hover:opacity-100 hover:brightness-110"
                    />
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 text-xs text-white/60">
                    <span className="break-all font-mono tracking-wider text-purple-200/80">
                      github.com/sudenasbaygin
                    </span>

                    <Sparkles
                      size={13}
                      className="shrink-0 text-fuchsia-300"
                    />
                  </div>
                </div>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
