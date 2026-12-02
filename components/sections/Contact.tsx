"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import {
  CONTACT_EMAIL,
  CV_EN_PATH,
  CV_TR_PATH,
  GITHUB_URL,
  LINKEDIN_URL,
} from "@/data/siteConfig";

const SOCIALS = [
  {
    label: "GitHub",
    handle: "@sudenasbaygin",
    href: GITHUB_URL,
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    handle: "in/sudenas-baygin",
    href: LINKEDIN_URL,
    icon: FaLinkedinIn,
  },
];

const STARS = [
  { x: 8, y: 18, size: 2, delay: 0.2 },
  { x: 19, y: 72, size: 3, delay: 1.1 },
  { x: 35, y: 12, size: 2, delay: 0.7 },
  { x: 54, y: 83, size: 2, delay: 1.8 },
  { x: 71, y: 15, size: 3, delay: 0.5 },
  { x: 87, y: 65, size: 2, delay: 1.4 },
  { x: 94, y: 27, size: 2, delay: 0.9 },
];

export default function Contact() {
  const reduceMotion = useReducedMotion();

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setFeedback(`You can email me directly at ${CONTACT_EMAIL}.`);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const subject = encodeURIComponent(`Hello Sudenas — from ${form.name}`);

    const body = encodeURIComponent(
      `Hi Sudenas,\n\n${form.message}\n\n— ${form.name} (${form.email})`
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    setFeedback("Opening your email app with your note ready.");
  }

  return (
    <section
      id="contact"
      className="portfolio-section relative isolate w-full scroll-mt-24 overflow-hidden border-t border-white/[0.07] py-24 text-white sm:py-28"
    >
      {/* BACKGROUND ATMOSPHERE — consistent with About / Projects / TechStack */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-36 top-20 h-[280px] w-[280px] rounded-full bg-violet-500/[0.12] blur-[80px] md:h-[400px] md:w-[400px] md:blur-[130px]" />
        <div className="absolute -right-36 top-1/3 hidden h-[420px] w-[420px] rounded-full bg-fuchsia-500/[0.10] blur-[130px] sm:block" />
        <div className="absolute bottom-0 left-1/3 hidden h-[320px] w-[400px] rounded-full bg-pink-400/[0.07] blur-[130px] md:block" />

        {STARS.map((star, index) => (
          <span
            key={index}
            className={`absolute rounded-full bg-purple-100 shadow-[0_0_10px_3px_rgba(216,180,254,0.28)] ${index % 2 === 1 ? "hidden sm:block" : ""} ${reduceMotion ? "opacity-50" : "animate-twinkle"}`}
            style={
              {
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: star.size,
                height: star.size,
                "--twinkle-delay": `${star.delay}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* MAIN CONTAINER */}
      <div className="portfolio-container">
        {/* SECTION HEADING */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 max-w-2xl sm:mb-14"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-fuchsia-300/20 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium tracking-wider text-purple-100/90 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-fuchsia-300" />
            SAY HELLO
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Let&apos;s{" "}
            <span className="bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
              talk
            </span>
            <span className="text-fuchsia-300">.</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-white/65 sm:text-base">
            Always happy to chat about internships, backend or full-stack
            projects, or new ideas. Drop me a quick note or grab my CV below.
          </p>
        </motion.div>

        {/* CONTACT LAYOUT — matching translucent glass-card aesthetic */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-7">
          {/* LEFT: DIRECT CONTACT & CV */}
          <motion.aside
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="glass-card aurora-card relative flex flex-col overflow-hidden rounded-[26px] p-6 transition-[border-color,box-shadow] duration-500 sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-fuchsia-400/15 blur-[75px]"
            />

            <div className="relative z-10">
              <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Reach out anytime
              </h3>

              <p className="mt-2 text-sm leading-6 text-white/65">
                Email is the quickest way to reach me. You can also find my
                projects on GitHub or connect on LinkedIn.
              </p>

              {/* EMAIL + COPY */}
              <div className="mt-6 flex items-center gap-2 rounded-2xl border border-white/[0.09] bg-white/[0.035] p-2.5 transition-colors duration-300 hover:border-fuchsia-300/30 hover:bg-white/[0.055]">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex min-w-0 flex-1 items-center gap-3 rounded-xl p-1"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-fuchsia-300/20 bg-gradient-to-br from-violet-400/20 to-pink-400/15 text-fuchsia-200">
                    <Mail className="h-4 w-4" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] text-white/55">Email</p>
                    <p className="truncate text-sm font-medium text-white/95">
                      {CONTACT_EMAIL}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] px-3 text-xs font-medium text-white/80 transition-colors hover:border-fuchsia-300/35 hover:bg-fuchsia-400/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300/60"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-300" />
                      <span className="text-emerald-200">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* SOCIALS */}
              <div className="mt-6 space-y-2">
                {SOCIALS.map(({ label, handle, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 transition-all duration-300 hover:border-white/[0.08] hover:bg-white/[0.045]"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-purple-200/80 transition-colors group-hover:text-fuchsia-200" />

                    <span className="text-sm font-medium text-white/90">
                      {label}
                    </span>

                    <span className="ml-auto truncate text-xs text-white/55 transition-colors group-hover:text-white/75">
                      {handle}
                    </span>

                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fuchsia-200" />
                  </a>
                ))}
              </div>

              {/* CV DOWNLOADS */}
              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/55">
                  Download CV
                </p>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={CV_EN_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-fuchsia-300/20 bg-fuchsia-400/[0.09] px-3.5 py-2.5 text-xs font-medium text-purple-100 transition-all hover:-translate-y-0.5 hover:border-fuchsia-300/40 hover:bg-fuchsia-400/[0.16]"
                  >
                    <Download className="h-3.5 w-3.5 text-fuchsia-300" />
                    English (PDF)
                  </a>

                  <a
                    href={CV_TR_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-xs font-medium text-white/85 transition-all hover:-translate-y-0.5 hover:border-purple-300/30 hover:bg-white/[0.08]"
                  >
                    <Download className="h-3.5 w-3.5 text-purple-300" />
                    Türkçe (PDF)
                  </a>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-auto flex items-center gap-2 pt-6 text-xs text-white/55">
              <MapPin className="h-3.5 w-3.5 text-fuchsia-300/90" />
              <span>Sivas, Türkiye</span>
            </div>
          </motion.aside>

          {/* RIGHT: QUICK NOTE FORM */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="glass-card aurora-card relative overflow-hidden rounded-[26px] p-6 transition-[border-color,box-shadow] duration-500 sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-300/50 to-transparent"
            />

            <div className="relative z-10 mb-6 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  Send a quick note
                </h3>
                <p className="mt-1 text-xs text-white/55">
                  I usually reply within a day.
                </p>
              </div>

              <div className="hidden h-10 w-10 items-center justify-center rounded-xl border border-fuchsia-300/20 bg-fuchsia-400/[0.08] text-fuchsia-200 sm:flex">
                <Send className="h-4 w-4" />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="relative z-10 space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-medium text-white/80"
                  >
                    Name
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      setFeedback("");
                    }}
                    required
                    className="h-11 w-full rounded-xl border border-white/[0.10] bg-white/[0.035] px-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-white/40 hover:border-white/[0.18] focus:border-fuchsia-300/50 focus:bg-white/[0.055] focus:ring-4 focus:ring-fuchsia-400/[0.10]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-medium text-white/80"
                  >
                    Email
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@email.com"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      setFeedback("");
                    }}
                    required
                    className="h-11 w-full rounded-xl border border-white/[0.10] bg-white/[0.035] px-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-white/40 hover:border-white/[0.18] focus:border-fuchsia-300/50 focus:bg-white/[0.055] focus:ring-4 focus:ring-fuchsia-400/[0.10]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-medium text-white/80"
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Hey Sudenas, ..."
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    setFeedback("");
                  }}
                  required
                  className="w-full resize-y rounded-xl border border-white/[0.10] bg-white/[0.035] px-4 py-3.5 text-sm leading-6 text-white outline-none transition-all duration-300 placeholder:text-white/40 hover:border-white/[0.18] focus:border-fuchsia-300/50 focus:bg-white/[0.055] focus:ring-4 focus:ring-fuchsia-400/[0.10]"
                />
              </div>

              <div className="flex flex-col items-start gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <p
                  aria-live="polite"
                  className="max-w-xs text-xs leading-5 text-white/55"
                >
                  {feedback || "Opens your email app with everything filled in."}
                </p>

                <motion.button
                  type="submit"
                  whileHover={reduceMotion ? undefined : { y: -2 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  className="group inline-flex h-11 w-full shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 px-6 text-sm font-medium text-white shadow-[0_10px_30px_-8px_rgba(217,70,239,0.55)] transition-shadow duration-300 hover:shadow-[0_14px_38px_-6px_rgba(217,70,239,0.75)] sm:w-auto"
                >
                  Send Message
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
