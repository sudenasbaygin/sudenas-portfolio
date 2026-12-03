"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  projects,
  type Project,
  type ProjectVisualKind,
} from "@/data/projects";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  FileSearch,
  FileText,
  Leaf,
  MapPin,
  Orbit,
  Plane,
  Sparkles,
  Stethoscope,
  X,
  type LucideIcon,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Starfield from "@/components/layout/Starfield";

const emptySubscribe = () => () => {};

const visualStyleMap: Record<
  ProjectVisualKind,
  { icon: LucideIcon; gradient: string; glow: string; iconTint: string }
> = {
  internship: {
    icon: Briefcase,
    gradient: "from-[#351e54] via-[#54327a] to-[#26163f]",
    glow: "bg-violet-400/25",
    iconTint: "text-violet-100",
  },
  botanic: {
    icon: Leaf,
    gradient: "from-[#281e4d] via-[#4a2b6e] to-[#1e2f4a]",
    glow: "bg-emerald-300/20",
    iconTint: "text-emerald-200",
  },
  research: {
    icon: FileSearch,
    gradient: "from-[#321b52] via-[#5c3075] to-[#281744]",
    glow: "bg-fuchsia-400/25",
    iconTint: "text-fuchsia-200",
  },
  iot: {
    icon: Cpu,
    gradient: "from-[#231d4f] via-[#413078] to-[#1c234a]",
    glow: "bg-sky-400/20",
    iconTint: "text-sky-200",
  },
  mvp: {
    icon: MapPin,
    gradient: "from-[#311c52] via-[#552e77] to-[#221a45]",
    glow: "bg-amber-300/20",
    iconTint: "text-amber-200",
  },
  healthcare: {
    icon: Stethoscope,
    gradient: "from-[#2f1a4e] via-[#562e73] to-[#24163d]",
    glow: "bg-pink-400/20",
    iconTint: "text-pink-200",
  },
  space: {
    icon: Orbit,
    gradient: "from-[#1e1742] via-[#3c276b] to-[#171232]",
    glow: "bg-indigo-400/25",
    iconTint: "text-indigo-200",
  },
  desktop: {
    icon: Plane,
    gradient: "from-[#2c1c4b] via-[#4f3070] to-[#22163b]",
    glow: "bg-purple-400/20",
    iconTint: "text-purple-100",
  },
};

const getTagStyle = (tag: string) => {
  const t = tag.toLowerCase();

  if (/react|next|typescript|javascript|responsive|ui|mobile/.test(t))
    return "border-sky-300/20 bg-sky-300/10 text-sky-200";

  if (/node|fastapi|python|express|rest|c#|windows|oop|desktop|grok/.test(t))
    return "border-emerald-300/20 bg-emerald-300/10 text-emerald-200";

  if (/security|jwt|rbac|auth|cyber|iot|sensor|automation|mvp/.test(t))
    return "border-pink-300/20 bg-pink-300/10 text-pink-200";

  if (/sql|postgres|mysql|database|data|dataset|nominatim|overpass/.test(t))
    return "border-indigo-300/20 bg-indigo-300/10 text-indigo-200";

  if (/ocr|speech|machine|image|multimodal|quality|ai/.test(t))
    return "border-fuchsia-300/20 bg-fuchsia-300/10 text-fuchsia-200";

  return "border-violet-200/15 bg-violet-300/[0.08] text-violet-100";
};

function ProjectVisualFallback({
  visualKind,
  reduceMotion,
  large = false,
}: {
  visualKind: ProjectVisualKind;
  reduceMotion: boolean;
  large?: boolean;
}) {
  const visual = visualStyleMap[visualKind];
  const Icon = visual.icon;

  return (
    <div
      className={`absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br ${visual.gradient}`}
    >
      <div
        aria-hidden="true"
        className={`absolute h-44 w-44 rounded-full ${visual.glow} blur-3xl ${reduceMotion ? "" : "animate-soft-glow"}`}
      />

      <div
        className={`relative flex items-center justify-center rounded-[24px] border border-white/20 bg-white/[0.08] shadow-2xl backdrop-blur-md ${large ? "h-24 w-24" : "h-20 w-20"} ${visual.iconTint}`}
      >
        <Icon size={large ? 40 : 34} strokeWidth={1.35} />
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const closeModal = () => setSelectedProject(null);

  const markImageFailed = (projectId: string) => {
    setFailedImages((prev) => ({ ...prev, [projectId]: true }));
  };

  return (
    <section
      id="projects"
      className="portfolio-section relative isolate w-full scroll-mt-24 overflow-hidden border-t border-white/[0.07] py-24 sm:py-28"
    >
      {/* Dreamy background glows (CSS animated) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          className={`absolute -left-40 top-20 h-64 w-64 rounded-full bg-violet-500/[0.12] blur-[75px] md:h-96 md:w-96 md:blur-[120px] ${reduceMotion ? "" : "animate-soft-glow"}`}
        />

        <div
          className={`absolute -right-32 top-1/3 hidden h-[440px] w-[440px] rounded-full bg-fuchsia-500/[0.09] blur-[130px] sm:block ${reduceMotion ? "" : "animate-soft-glow"}`}
        />

        <div className="absolute bottom-0 left-1/3 hidden h-72 w-72 rounded-full bg-pink-400/[0.06] blur-[120px] md:block" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(192,132,252,0.035),transparent_60%)]" />

        <Starfield variant="projects" reduceMotion={!!reduceMotion} />
      </div>

      <div className="portfolio-container">
        {/* Heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col justify-between gap-6 sm:mb-14 sm:flex-row sm:items-end"
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-300/20 bg-white/[0.045] px-4 py-2 text-xs font-medium text-purple-100/90 shadow-[0_0_30px_rgba(168,85,247,0.08)] backdrop-blur-md">
              <Sparkles size={14} className="text-fuchsia-300" />
              PROJECTS
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Selected{" "}
              <span className="bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                Projects
              </span>
              <span className="text-fuchsia-300">.</span>
            </h2>

            <p className="max-w-xl text-sm leading-7 text-white/65 sm:text-base">
              Internship work, academic research, image dataset preparation, IoT
              teamwork, in-progress freelance MVP work, and hackathon builds.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-full border border-white/[0.07] bg-white/[0.025] px-3.5 py-2 text-xs text-white/65 sm:self-auto">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fuchsia-300 opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-fuchsia-300" />
            </span>

            {String(projects.length).padStart(2, "0")} projects
          </div>
        </motion.div>

        {/* Project grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => {
            const showImage =
              Boolean(project.imageUrl) && !failedImages[project.id];

            return (
              <motion.button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.45,
                  delay: (index % 3) * 0.06,
                }}
                whileHover={reduceMotion ? undefined : { y: -6 }}
                whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                aria-label={`Open details for ${project.title}`}
                className="glass-card aurora-card group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-[26px] border border-white/[0.08] text-left transition-[border-color,box-shadow] duration-500 hover:border-fuchsia-300/30 hover:shadow-[0_15px_50px_rgba(139,92,246,0.13)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300/60"
              >
                {/* Top hover glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-20 z-20 h-40 w-40 rounded-full bg-fuchsia-400/0 blur-[60px] transition-all duration-700 group-hover:bg-fuchsia-400/20"
                />

                {/* Project media */}
                <div className="relative h-48 w-full overflow-hidden sm:h-52">
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500/30 via-fuchsia-500/10 to-pink-400/20" />

                  {showImage && project.imageUrl ? (
                    <Image
                      src={project.imageUrl}
                      alt={`${project.title} preview`}
                      fill
                      loading="lazy"
                      quality={80}
                      sizes="(max-width: 640px) 92vw, (max-width: 1280px) 46vw, 380px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      onError={() => markImageFailed(project.id)}
                    />
                  ) : (
                    <ProjectVisualFallback
                      visualKind={project.visualKind}
                      reduceMotion={!!reduceMotion}
                    />
                  )}

                  {/* Image gradient */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1c122b] via-[#1c122b]/30 to-black/10" />

                  {/* Project category + status */}
                  <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1b1028]/70 px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider text-white/95 backdrop-blur-md">
                      <Sparkles size={11} className="text-fuchsia-200" />
                      {project.category}
                    </div>

                    {project.status === "In Progress" && (
                      <div className="flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-500/20 px-2.5 py-1.5 text-[10px] font-semibold tracking-wider text-amber-200 backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                        IN PROGRESS
                      </div>
                    )}
                  </div>

                  {/* Corner indicator */}
                  <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white shadow-lg backdrop-blur-md transition-all duration-300 group-hover:border-fuchsia-200/50 group-hover:bg-fuchsia-300/20">
                    <ArrowUpRight size={18} />
                  </div>

                  {/* Card title over image */}
                  <div className="absolute bottom-4 left-5 right-5">
                    <p className="mb-1.5 truncate text-[10px] font-medium uppercase tracking-[0.17em] text-fuchsia-200/95">
                      {project.subtitle}
                    </p>

                    <h3 className="truncate text-xl font-semibold tracking-tight text-white drop-shadow-lg">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Card content */}
                <div className="relative flex flex-1 flex-col p-5">
                  <p className="line-clamp-2 min-h-[44px] text-sm leading-[22px] text-white/70">
                    {project.description}
                  </p>

                  <div className="mt-4 flex min-h-7 flex-wrap items-center gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-lg border px-2.5 py-1 text-[10px] font-medium ${getTagStyle(tag)}`}
                      >
                        {tag}
                      </span>
                    ))}

                    {project.tags.length > 3 && (
                      <span className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-2 py-1 text-[10px] text-white/60">
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-white/[0.08] pt-4">
                    <span className="truncate pr-3 text-[11px] font-medium text-white/60">
                      {project.period}
                    </span>

                    <span className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-fuchsia-200 transition-all duration-300 group-hover:gap-2.5 group-hover:text-pink-200">
                      Details
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* =====================================================
          PROJECT DETAIL MODAL — PORTAL
      ===================================================== */}
      {isClient &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                key="project-modal-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                onMouseDown={(event) => {
                  if (event.target === event.currentTarget) {
                    closeModal();
                  }
                }}
                className="fixed inset-0 z-[99999] flex items-center justify-center overflow-y-auto bg-[#10081c]/80 p-4 backdrop-blur-xl sm:p-6"
              >
                {/* Ambient modal glows */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none fixed inset-0 overflow-hidden"
                >
                  <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-violet-500/20 blur-[120px]" />
                  <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-fuchsia-500/15 blur-[130px]" />
                </div>

                {/* Modal dialog */}
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="project-modal-title"
                  initial={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 24, scale: 0.96 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 12, scale: 0.98 }
                  }
                  transition={{
                    duration: 0.28,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative z-10 my-auto w-full max-w-2xl overflow-hidden rounded-[28px] border border-violet-200/20 bg-[#211532]/95 shadow-[0_25px_100px_rgba(0,0,0,0.55),0_0_80px_rgba(168,85,247,0.15)] backdrop-blur-2xl"
                >
                  {/* Top bar */}
                  <div className="relative flex items-center justify-between border-b border-white/[0.08] px-5 py-4 sm:px-7">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-fuchsia-200/15 bg-gradient-to-br from-violet-400/15 to-fuchsia-400/15 text-fuchsia-200">
                        <Sparkles size={17} />
                      </div>

                      <div>
                        <p className="text-xs font-semibold tracking-wide text-white/90">
                          PROJECT SPOTLIGHT
                        </p>

                        <p className="mt-0.5 text-[10px] text-white/55">
                          Role &amp; key contributions
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={closeModal}
                      aria-label="Close project details"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/75 transition-all hover:rotate-90 hover:border-fuchsia-200/30 hover:bg-fuchsia-300/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300/60"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  {/* Scrollable content */}
                  <div className="relative max-h-[calc(100svh-115px)] overflow-y-auto">
                    <div className="p-5 sm:p-7">
                      {/* Large project preview */}
                      <div className="group/modal relative mb-7 h-48 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/20 via-[#302044] to-fuchsia-500/15 sm:h-64">
                        {selectedProject.imageUrl &&
                        !failedImages[selectedProject.id] ? (
                          <Image
                            key={selectedProject.id}
                            src={selectedProject.imageUrl}
                            alt={`${selectedProject.title} project preview`}
                            fill
                            quality={86}
                            sizes="(max-width: 768px) 92vw, 640px"
                            className="object-contain transition-transform duration-700 group-hover/modal:scale-[1.03]"
                            onError={() => markImageFailed(selectedProject.id)}
                          />
                        ) : (
                          <ProjectVisualFallback
                            visualKind={selectedProject.visualKind}
                            reduceMotion={!!reduceMotion}
                            large
                          />
                        )}

                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211532]/60 via-transparent to-transparent" />

                        <div className="absolute bottom-3 left-3 flex flex-wrap items-center gap-2">
                          <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-[10px] uppercase tracking-wider text-white/95 backdrop-blur-md">
                            <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-300" />
                            {selectedProject.category} · {selectedProject.period}
                          </div>

                          {selectedProject.status === "In Progress" && (
                            <div className="flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-500/25 px-3 py-1.5 text-[10px] font-semibold text-amber-100 backdrop-blur-md">
                              <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                              IN PROGRESS
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Project title */}
                      <div className="mb-6">
                        <div className="mb-2 flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-fuchsia-200/85">
                          <Sparkles size={12} />
                          <span>{selectedProject.subtitle}</span>
                        </div>

                        <h3
                          id="project-modal-title"
                          className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
                        >
                          {selectedProject.title}
                        </h3>

                        <p className="mt-2 text-xs font-medium text-purple-200/80">
                          {selectedProject.role} · {selectedProject.category} ·{" "}
                          {selectedProject.period}
                        </p>

                        <div className="mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-300" />
                      </div>

                      {/* Overview */}
                      <div className="mb-6">
                        <div className="mb-3 flex items-center gap-2">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-300/10 text-violet-200">
                            <FileText size={14} />
                          </span>

                          <h4 className="text-sm font-semibold text-white/90">
                            Overview
                          </h4>
                        </div>

                        <p className="text-sm leading-7 text-purple-100/80">
                          {selectedProject.description}
                        </p>
                      </div>

                      {/* Contributions */}
                      <div className="mb-7">
                        <div className="mb-3 flex items-center gap-2">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-pink-300/10 text-pink-200">
                            <CheckCircle2 size={14} />
                          </span>

                          <h4 className="text-sm font-semibold text-white/90">
                            My Contributions
                          </h4>
                        </div>

                        <ul className="space-y-2.5">
                          {selectedProject.contributions.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-6 text-purple-100/80"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-fuchsia-300/85" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div className="mb-7">
                        <div className="mb-3 flex items-center gap-2">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-fuchsia-300/10 text-fuchsia-200">
                            <Code2 size={14} />
                          </span>

                          <h4 className="text-sm font-semibold text-white/90">
                            Technologies &amp; Focus Areas
                          </h4>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {selectedProject.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`rounded-xl border px-3 py-2 text-xs font-medium ${getTagStyle(tag)}`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Verified project links */}
                      <div className="border-t border-white/[0.08] pt-5">
                        <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.16em] text-white/55">
                          Project Links
                        </p>

                        <div className="flex flex-wrap gap-3">
                          {selectedProject.githubUrl && (
                            <a
                              href={selectedProject.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-11 items-center gap-2 rounded-xl border border-violet-200/15 bg-violet-300/[0.07] px-4 text-xs font-medium text-violet-100 transition-all hover:-translate-y-0.5 hover:border-violet-200/30 hover:bg-violet-300/[0.13]"
                            >
                              <FaGithub size={16} />
                              GitHub Repository
                              <ArrowUpRight size={13} />
                            </a>
                          )}

                          {selectedProject.liveUrl && (
                            <a
                              href={selectedProject.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 text-xs font-semibold text-white shadow-[0_5px_25px_rgba(168,85,247,0.2)] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(168,85,247,0.3)]"
                            >
                              <ExternalLink size={14} />
                              Live Website
                              <ArrowUpRight size={13} />
                            </a>
                          )}

                          {!selectedProject.githubUrl &&
                            !selectedProject.liveUrl && (
                              <p className="text-xs leading-6 text-white/60">
                                Repository and technical documentation are
                                private or available upon request.
                              </p>
                            )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
