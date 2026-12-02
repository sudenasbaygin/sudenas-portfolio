"use client";

import React, { useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Code2,
  PanelsTopLeft,
  Server,
  Database,
  BrainCircuit,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
  Star,
  Braces,
  Terminal,
  Layers3,
  Hexagon,
  Command,
  Award,
  type LucideIcon,
} from "lucide-react";

import { techStackData } from "@/data/techStack";
import { certificates } from "@/data/certificates";
import Starfield from "@/components/layout/Starfield";

type CategoryStyle = {
  icon: LucideIcon;
  accent: string;
  accentSoft: string;
  accentBorder: string;
  accentText: string;
  accentGlow: string;
  accentGradient: string;
  accentOrb: string;
  accentDot: string;
  accentLine: string;
  decorativeIcon: LucideIcon;
};

const categoryStyles: CategoryStyle[] = [
  {
    icon: Code2,
    accent: "#C4A1FF",
    accentSoft: "rgba(196, 161, 255, 0.12)",
    accentBorder: "rgba(196, 161, 255, 0.24)",
    accentText: "text-[#D5BBFF]",
    accentGlow: "rgba(169, 120, 255, 0.19)",
    accentGradient:
      "linear-gradient(135deg, rgba(169,120,255,0.19), rgba(196,161,255,0.015) 75%)",
    accentOrb: "bg-violet-400/20",
    accentDot: "bg-violet-300",
    accentLine: "from-violet-300 via-purple-300 to-transparent",
    decorativeIcon: Braces,
  },
  {
    icon: PanelsTopLeft,
    accent: "#FFABD7",
    accentSoft: "rgba(255, 171, 215, 0.11)",
    accentBorder: "rgba(255, 171, 215, 0.24)",
    accentText: "text-[#FFBFDF]",
    accentGlow: "rgba(255, 125, 196, 0.18)",
    accentGradient:
      "linear-gradient(135deg, rgba(255,125,196,0.16), rgba(255,171,215,0.012) 75%)",
    accentOrb: "bg-pink-400/20",
    accentDot: "bg-pink-300",
    accentLine: "from-pink-300 via-rose-300 to-transparent",
    decorativeIcon: PanelsTopLeft,
  },
  {
    icon: Server,
    accent: "#A7D8FF",
    accentSoft: "rgba(167, 216, 255, 0.10)",
    accentBorder: "rgba(167, 216, 255, 0.23)",
    accentText: "text-[#B9E2FF]",
    accentGlow: "rgba(103, 184, 255, 0.17)",
    accentGradient:
      "linear-gradient(135deg, rgba(103,184,255,0.15), rgba(167,216,255,0.012) 75%)",
    accentOrb: "bg-sky-400/20",
    accentDot: "bg-sky-300",
    accentLine: "from-sky-300 via-blue-300 to-transparent",
    decorativeIcon: Terminal,
  },
  {
    icon: Database,
    accent: "#E0ACFF",
    accentSoft: "rgba(224, 172, 255, 0.11)",
    accentBorder: "rgba(224, 172, 255, 0.23)",
    accentText: "text-[#E7C0FF]",
    accentGlow: "rgba(201, 133, 255, 0.17)",
    accentGradient:
      "linear-gradient(135deg, rgba(201,133,255,0.16), rgba(224,172,255,0.012) 75%)",
    accentOrb: "bg-fuchsia-400/20",
    accentDot: "bg-fuchsia-300",
    accentLine: "from-fuchsia-300 via-purple-300 to-transparent",
    decorativeIcon: Layers3,
  },
  {
    icon: BrainCircuit,
    accent: "#C3B8FF",
    accentSoft: "rgba(195, 184, 255, 0.11)",
    accentBorder: "rgba(195, 184, 255, 0.23)",
    accentText: "text-[#D0C7FF]",
    accentGlow: "rgba(151, 132, 255, 0.17)",
    accentGradient:
      "linear-gradient(135deg, rgba(151,132,255,0.15), rgba(195,184,255,0.012) 75%)",
    accentOrb: "bg-indigo-400/20",
    accentDot: "bg-indigo-300",
    accentLine: "from-indigo-300 via-violet-300 to-transparent",
    decorativeIcon: Hexagon,
  },
  {
    icon: ShieldCheck,
    accent: "#FFB9C9",
    accentSoft: "rgba(255, 185, 201, 0.10)",
    accentBorder: "rgba(255, 185, 201, 0.23)",
    accentText: "text-[#FFC9D5]",
    accentGlow: "rgba(255, 140, 168, 0.16)",
    accentGradient:
      "linear-gradient(135deg, rgba(255,140,168,0.14), rgba(255,185,201,0.012) 75%)",
    accentOrb: "bg-rose-400/20",
    accentDot: "bg-rose-300",
    accentLine: "from-rose-300 via-pink-300 to-transparent",
    decorativeIcon: Command,
  },
];

const backgroundStars = [
  { x: "5%", y: "12%", size: 11, delay: 0.2 },
  { x: "92%", y: "9%", size: 14, delay: 1.1 },
  { x: "85%", y: "43%", size: 9, delay: 0.7 },
  { x: "9%", y: "73%", size: 12, delay: 1.5 },
  { x: "96%", y: "84%", size: 10, delay: 0.4 },
  { x: "47%", y: "5%", size: 8, delay: 1.8 },
];

function SectionHeading() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative mb-10 md:mb-12"
    >
      <div className="mb-3 flex items-center gap-2.5">
        <span className="relative flex h-7 w-7 items-center justify-center rounded-xl border border-purple-300/20 bg-purple-300/[0.08]">
          <Sparkles size={15} strokeWidth={1.7} className="text-purple-200" />
          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-pink-300 shadow-[0_0_12px_rgba(249,168,212,0.8)]" />
        </span>

        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-purple-200/85">
          Technologies
        </span>
      </div>

      <h2 className="text-3xl font-bold tracking-[-0.045em] text-white sm:text-4xl md:text-5xl">
        Tech{" "}
        <span className="relative inline-block">
          <span className="bg-gradient-to-r from-[#C5A7FF] via-[#F1B6E0] to-[#B8C7FF] bg-clip-text text-transparent">
            Stack
          </span>

          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -right-5 -top-2 text-pink-200 ${reduceMotion ? "opacity-65" : "animate-twinkle"}`}
          >
            <Star size={12} fill="currentColor" strokeWidth={1} />
          </span>
        </span>
      </h2>
    </motion.div>
  );
}

function FloatingStars({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {backgroundStars.map((star, index) => (
        <span
          key={index}
          className={`absolute text-purple-200/70 ${index % 2 === 1 ? "hidden sm:block" : ""} ${reduceMotion ? "opacity-40" : "animate-twinkle"}`}
          style={
            {
              left: star.x,
              top: star.y,
              "--twinkle-duration": `${3.2 + index * 0.35}s`,
              "--twinkle-delay": `${star.delay}s`,
            } as CSSProperties
          }
        >
          <Sparkles size={star.size} strokeWidth={1.3} />
        </span>
      ))}

      <div className="absolute -left-32 top-24 h-56 w-56 rounded-full bg-purple-500/[0.07] blur-[75px] md:h-72 md:w-72 md:blur-[110px]" />
      <div className="absolute -right-32 top-1/3 hidden h-80 w-80 rounded-full bg-pink-500/[0.06] blur-[120px] sm:block" />
      <div className="absolute bottom-0 left-[40%] hidden h-64 w-64 rounded-full bg-indigo-400/[0.045] blur-[110px] md:block" />
      <Starfield variant="stack" reduceMotion={reduceMotion} />
    </div>
  );
}

function SkillChip({
  skill,
  style,
}: {
  skill: string;
  style: CategoryStyle;
}) {
  return (
    <span className="group/chip relative inline-flex cursor-default items-center gap-2 overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.035] px-3 py-[9px] text-[11px] font-medium tracking-[0.005em] text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.17] hover:bg-white/[0.075] hover:text-white sm:text-xs">
      <span
        className={`h-[5px] w-[5px] shrink-0 rounded-full ${style.accentDot} opacity-85 transition-all duration-300 group-hover/chip:scale-125 group-hover/chip:opacity-100`}
        style={{
          boxShadow: `0 0 7px ${style.accentGlow}`,
        }}
      />

      <span className="relative z-10 whitespace-nowrap">{skill}</span>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/chip:opacity-100"
        style={{
          background: `linear-gradient(120deg, ${style.accentSoft}, transparent 75%)`,
        }}
      />
    </span>
  );
}

function CardCornerDetails({ style }: { style: CategoryStyle }) {
  const DecorativeIcon = style.decorativeIcon;

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-80 blur-[45px] transition-all duration-700 group-hover/card:scale-125 group-hover/card:opacity-100"
        style={{
          background: style.accentGlow,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-12 h-32 w-32 rounded-full opacity-40 blur-[48px] transition-opacity duration-500 group-hover/card:opacity-80"
        style={{
          background: style.accentGlow,
        }}
      />

      <DecorativeIcon
        aria-hidden="true"
        size={92}
        strokeWidth={0.55}
        className="pointer-events-none absolute -bottom-5 -right-4 rotate-[-12deg] opacity-[0.045] transition-all duration-700 group-hover/card:rotate-0 group-hover/card:opacity-[0.10]"
        style={{
          color: style.accent,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-5 h-1.5 w-1.5 rounded-full opacity-70"
        style={{
          backgroundColor: style.accent,
          boxShadow: `0 0 12px ${style.accentGlow}`,
        }}
      />
    </>
  );
}

type CategoryCardProps = {
  category: (typeof techStackData)[number];
  index: number;
};

function CategoryCard({ category, index }: CategoryCardProps) {
  const [hovered, setHovered] = useState(false);
  const reduceMotion = useReducedMotion();

  const style = categoryStyles[index % categoryStyles.length];
  const Icon = style.icon;

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.5,
        delay: (index % 3) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      className="group/card relative flex min-h-[205px] flex-col overflow-hidden rounded-[27px] border p-5 transition-[border-color,box-shadow] duration-500 sm:p-6"
      style={{
        borderColor: hovered ? style.accentBorder : "rgba(255,255,255,0.08)",
        background: hovered
          ? `linear-gradient(145deg, ${style.accentSoft}, rgba(255,255,255,0.025) 62%, rgba(255,255,255,0.012))`
          : `linear-gradient(145deg, ${style.accentSoft.replace(
              /[\d.]+\)$/,
              "0.055)"
            )}, rgba(255,255,255,0.018) 58%, rgba(255,255,255,0.012))`,
        boxShadow: hovered
          ? `0 16px 48px -25px ${style.accentGlow}, inset 0 1px 0 rgba(255,255,255,0.06)`
          : "inset 0 1px 0 rgba(255,255,255,0.035)",
      }}
    >
      <CardCornerDetails style={style} />

      {/* Top accent */}
      <div
        aria-hidden="true"
        className={`absolute left-6 right-6 top-0 h-px origin-left bg-gradient-to-r transition-all duration-500 ${style.accentLine} ${hovered ? "scale-x-100 opacity-100" : "scale-x-50 opacity-55"}`}
      />

      <div className="relative z-10 flex h-full flex-col">
        {/* Card heading */}
        <div className="mb-5 flex items-center gap-3.5">
          <div
            className="relative flex h-[46px] w-[46px] shrink-0 items-center justify-center overflow-hidden rounded-[17px] border transition-transform duration-300 group-hover/card:-rotate-3 group-hover/card:scale-105"
            style={{
              borderColor: style.accentBorder,
              background: `linear-gradient(145deg, ${style.accentSoft}, rgba(255,255,255,0.025))`,
              boxShadow: hovered
                ? `0 0 25px -10px ${style.accentGlow}`
                : "none",
            }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-2 top-0 h-px"
              style={{
                background: `linear-gradient(90deg, transparent, ${style.accent}, transparent)`,
                opacity: 0.7,
              }}
            />

            <Icon size={21} strokeWidth={1.7} className={style.accentText} />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-[14px] font-semibold leading-snug tracking-[-0.015em] text-white/95 sm:text-[15px]">
              {category.title}
            </h3>

            <div className="mt-2 flex items-center gap-2">
              <span
                className="h-[3px] w-5 rounded-full transition-all duration-500 group-hover/card:w-8"
                style={{
                  background: style.accent,
                  boxShadow: `0 0 9px ${style.accentGlow}`,
                }}
              />

              <span className="text-[10px] font-medium tracking-[0.12em] text-white/55">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          </div>

          <div
            className={`self-start pt-1 transition-all duration-300 ${hovered ? "translate-x-0 translate-y-0 opacity-100" : "-translate-x-0.5 translate-y-0.5 opacity-45"}`}
          >
            <ArrowUpRight
              size={16}
              strokeWidth={1.5}
              style={{ color: style.accent }}
            />
          </div>
        </div>

        {/* Small divider */}
        <div className="mb-4 h-px w-full bg-gradient-to-r from-white/[0.10] via-white/[0.045] to-transparent" />

        {/* Skill list */}
        <div className="flex flex-wrap content-start gap-2">
          {category.skills.map((skill) => (
            <SkillChip key={skill} skill={skill} style={style} />
          ))}
        </div>

        {/* Bottom accent */}
        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span
                className="h-1 w-1 rounded-full"
                style={{ background: style.accent, opacity: 0.85 }}
              />
              <span className="text-[10px] font-medium tracking-[0.13em] text-white/55">
                {category.skills.length} SKILLS
              </span>
            </div>

            <div
              className="h-[2px] rounded-full transition-all duration-300"
              style={{
                width: hovered ? 38 : 16,
                opacity: hovered ? 0.9 : 0.35,
                background: `linear-gradient(90deg, ${style.accent}, transparent)`,
              }}
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function TechStack() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="tech-stack"
      className="portfolio-section relative w-full scroll-mt-24 overflow-hidden border-t border-white/[0.07] py-20 md:py-24"
    >
      <FloatingStars reduceMotion={!!reduceMotion} />

      <div className="portfolio-container relative z-10">
        <SectionHeading />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {techStackData.map((category, index) => (
            <CategoryCard
              key={category.title}
              category={category}
              index={index}
            />
          ))}
        </div>

        {/* Certifications strip */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mt-10 rounded-[26px] border border-white/[0.08] bg-white/[0.025] p-5 backdrop-blur-md sm:p-6 md:backdrop-blur-xl"
        >
          <div className="mb-4 flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-fuchsia-300/20 bg-fuchsia-400/[0.08] text-fuchsia-200">
              <Award size={16} />
            </span>

            <div>
              <h3 className="text-sm font-semibold text-white/95">
                Certifications
              </h3>
              <p className="text-xs text-white/60">
                Completed programs in Linux, networking, SQL, and cybersecurity
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert) => (
              <div
                key={`${cert.issuer}-${cert.title}`}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-white/[0.025] px-4 py-3 transition-colors duration-300 hover:border-purple-300/25 hover:bg-white/[0.05]"
              >
                <span className="text-xs font-medium text-white/90">
                  {cert.title}
                </span>
                <span className="mt-1 text-[11px] text-purple-200/70">
                  {cert.issuer}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
