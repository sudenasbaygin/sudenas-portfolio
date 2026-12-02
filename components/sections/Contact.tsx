"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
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
    handle: "sudenasbaygin",
    href: GITHUB_URL,
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    handle: "linkedin.com/in/sudenas-baygin",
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
      setFeedback(`You can reach me directly at ${CONTACT_EMAIL}.`);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const subject = encodeURIComponent(`Portfolio Contact — ${form.name}`);

    const body = encodeURIComponent(
      `Hi Sudenas,\n\n${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    setFeedback("Your email app should open with your message ready.");
  }

  return (
    <section
      id="contact"
      className="portfolio-section relative isolate w-full scroll-mt-24 overflow-hidden border-t border-white/[0.07] py-24 text-white sm:py-32"
    >
      {/* BACKGROUND ATMOSPHERE */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-40 top-20 h-[280px] w-[280px] rounded-full bg-violet-500/[0.18] blur-[80px] md:h-[400px] md:w-[400px] md:blur-[130px]" />
        <div className="absolute -right-40 top-1/4 hidden h-[480px] w-[480px] rounded-full bg-fuchsia-500/[0.16] blur-[140px] sm:block" />
        <div className="absolute bottom-0 left-1/3 hidden h-[350px] w-[450px] rounded-full bg-sky-500/[0.12] blur-[140px] md:block" />

        {/* Gentle flowing light (CSS animated) */}
        <div
          className={`absolute -right-[12%] top-[28%] hidden h-40 w-[65%] rounded-[50%] bg-gradient-to-r from-transparent via-fuchsia-400/[0.07] to-violet-300/[0.1] blur-2xl sm:block ${reduceMotion ? "" : "animate-wave-drift"}`}
        />

        <div
          className={`absolute -left-[10%] bottom-[10%] hidden h-36 w-[55%] rounded-[50%] bg-gradient-to-r from-transparent via-sky-400/[0.06] to-purple-300/[0.09] blur-2xl sm:block ${reduceMotion ? "" : "animate-wave-drift-reverse"}`}
        />

        {/* Tiny stars (CSS animated) */}
        {STARS.map((star, index) => (
          <span
            key={index}
            className={`absolute rounded-full bg-purple-100 shadow-[0_0_12px_4px_rgba(216,180,254,0.3)] ${index % 2 === 1 ? "hidden sm:block" : ""} ${reduceMotion ? "opacity-60" : "animate-twinkle"}`}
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
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 max-w-3xl sm:mb-16"
        >
          <div className="mb-5 inline-flex items-center gap-2.5 text-sm font-medium text-purple-200">
            <span className="h-px w-8 bg-gradient-to-r from-violet-400 to-pink-300" />
            <Sparkles className="h-4 w-4 text-pink-300" />
            <span>CONTACT</span>
          </div>

          <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl md:text-6xl">
            Get in{" "}
            <span className="bg-gradient-to-r from-blue-300 via-violet-200 to-pink-300 bg-clip-text text-transparent">
              touch
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
            Reach out for internship opportunities, project collaborations, or
            questions.
          </p>
        </motion.div>

        {/* CONTACT LAYOUT */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:gap-8">
          {/* LEFT: CONTACT DETAILS */}
          <motion.aside
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="relative flex min-h-[420px] flex-col overflow-hidden rounded-[28px] border border-white/[0.14] bg-[#23193c]/85 p-7 shadow-xl shadow-purple-950/30 backdrop-blur-lg sm:p-9 lg:p-10 md:backdrop-blur-xl"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-fuchsia-500/[0.18] blur-[90px]"
            />

            <div className="relative z-10">
              <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-300/30 bg-gradient-to-br from-violet-400/25 to-pink-400/20 text-violet-100 shadow-inner">
                <MessageCircle className="h-5 w-5" />
              </div>

              <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Contact Details
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-7 text-white/70 sm:text-base">
                Direct email, profiles, and downloadable CV files.
              </p>

              {/* EMAIL LINK + COPY */}
              <div className="mt-8 flex items-center gap-2 rounded-2xl border border-white/[0.12] bg-white/[0.05] p-3 transition-all duration-300 hover:border-violet-300/40 hover:bg-violet-400/[0.08]">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="group flex min-w-0 flex-1 items-center gap-3.5 rounded-xl p-1"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-400/30 to-pink-400/20 text-violet-100">
                    <Mail className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-white/60">Email</p>
                    <p className="mt-0.5 break-all text-sm font-medium text-white/95">
                      {CONTACT_EMAIL}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.06] px-3 text-xs font-medium text-white/80 transition-colors hover:border-fuchsia-300/35 hover:bg-fuchsia-400/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300/60"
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

              {/* SOCIAL & CV LINKS */}
              <div className="mt-8">
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-white/60">
                  Profiles &amp; Resume
                </p>

                <div className="space-y-2">
                  {SOCIALS.map(({ label, handle, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-300 hover:bg-white/[0.07]"
                    >
                      <Icon className="h-[18px] w-[18px] shrink-0 text-white/75 transition-colors group-hover:text-violet-200" />

                      <span className="text-sm font-medium text-white/90 transition-colors group-hover:text-white">
                        {label}
                      </span>

                      <span className="ml-auto truncate text-xs text-white/60 transition-colors group-hover:text-white/80">
                        {handle}
                      </span>

                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/55 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-200" />
                    </a>
                  ))}

                  <div className="flex flex-wrap gap-2 pt-2">
                    <a
                      href={CV_EN_PATH}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-purple-300/20 bg-purple-400/[0.08] px-3 py-2.5 text-xs font-medium text-purple-100 transition-colors hover:border-fuchsia-300/35 hover:bg-purple-400/[0.15]"
                    >
                      <FileText className="h-3.5 w-3.5 text-fuchsia-300" />
                      CV (EN · PDF)
                    </a>

                    <a
                      href={CV_TR_PATH}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2.5 text-xs font-medium text-white/85 transition-colors hover:border-purple-300/30 hover:bg-white/[0.08]"
                    >
                      <FileText className="h-3.5 w-3.5 text-purple-300" />
                      CV (TR · PDF)
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* BOTTOM DETAIL */}
            <div className="relative z-10 mt-auto flex items-center gap-2 border-t border-white/[0.1] pt-6 text-xs text-white/60">
              <MapPin className="h-3.5 w-3.5 text-fuchsia-300" />
              <span>Sivas, Türkiye</span>
            </div>
          </motion.aside>

          {/* RIGHT: MESSAGE FORM */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="relative overflow-hidden rounded-[28px] border border-white/[0.14] bg-[#271b42]/85 p-7 shadow-xl shadow-purple-950/30 backdrop-blur-lg sm:p-9 lg:p-11 md:backdrop-blur-xl"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-300/70 to-transparent"
            />

            <div className="relative z-10 mb-9 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-violet-200">
                  MESSAGE
                </p>

                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Send a message
                </h3>
              </div>

              <div className="hidden h-11 w-11 items-center justify-center rounded-2xl border border-pink-300/30 bg-pink-300/[0.12] text-pink-200 shadow-inner sm:flex">
                <Send className="h-[18px] w-[18px]" />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
              {/* NAME + EMAIL */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2.5 block text-sm font-medium text-white/90"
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
                    className="h-12 w-full rounded-xl border border-white/[0.14] bg-[#160f26]/85 px-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-white/45 hover:border-white/[0.22] focus:border-violet-400 focus:bg-[#160f26] focus:ring-4 focus:ring-violet-400/[0.12]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2.5 block text-sm font-medium text-white/90"
                  >
                    Email
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      setFeedback("");
                    }}
                    required
                    className="h-12 w-full rounded-xl border border-white/[0.14] bg-[#160f26]/85 px-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-white/45 hover:border-white/[0.22] focus:border-violet-400 focus:bg-[#160f26] focus:ring-4 focus:ring-violet-400/[0.12]"
                  />
                </div>
              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2.5 block text-sm font-medium text-white/90"
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  placeholder="Write your message..."
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    setFeedback("");
                  }}
                  required
                  className="w-full resize-y rounded-xl border border-white/[0.14] bg-[#160f26]/85 px-4 py-4 text-sm leading-7 text-white outline-none transition-all duration-300 placeholder:text-white/45 hover:border-white/[0.22] focus:border-violet-400 focus:bg-[#160f26] focus:ring-4 focus:ring-violet-400/[0.12]"
                />
              </div>

              {/* SUBMIT */}
              <div className="flex flex-col items-start gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <p
                  aria-live="polite"
                  className="max-w-xs text-xs leading-5 text-white/65"
                >
                  {feedback ||
                    "Opens your default email client with your message pre-filled."}
                </p>

                <motion.button
                  type="submit"
                  whileHover={reduceMotion ? undefined : { y: -2 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  className="group inline-flex h-12 w-full shrink-0 cursor-pointer items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-pink-500 px-6 text-sm font-semibold text-white shadow-[0_8px_30px_-8px_rgba(217,70,239,0.75)] transition-shadow duration-300 hover:shadow-[0_12px_40px_-6px_rgba(217,70,239,0.85)] sm:w-auto"
                >
                  Send message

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
