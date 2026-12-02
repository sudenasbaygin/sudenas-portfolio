import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { Terminal, ArrowUpRight } from "lucide-react";
import { GITHUB_URL, LINKEDIN_URL } from "@/data/siteConfig";

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: GITHUB_URL,
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: LINKEDIN_URL,
    icon: FaLinkedinIn,
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-16 w-full overflow-hidden">
      {/* Subtle gradient accent */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-purple-400/40 to-transparent"
      />

      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-32 w-[60%] -translate-x-1/2 rounded-full bg-purple-500/[0.045] blur-[80px]"
      />

      <div className="portfolio-container relative flex flex-col items-center gap-6 py-8 text-xs sm:flex-row sm:justify-between sm:gap-5">
        {/* Copyright */}
        <div className="flex items-center gap-2.5 text-text-secondary/75">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-purple-400/15 bg-purple-400/[0.06]">
            <Terminal size={14} className="text-purple-300" />
          </div>

          <span>
            © {new Date().getFullYear()}{" "}
            <span className="font-medium text-white/80">Sudenas Baygın.</span>
          </span>
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 text-text-secondary/65">
          <span>Built with</span>

          <span className="font-medium text-white/75 transition-colors duration-300 hover:text-sky-300">
            Next.js
          </span>

          <span>&amp;</span>

          <span className="font-medium text-white/75 transition-colors duration-300 hover:text-purple-300">
            Tailwind CSS
          </span>
        </div>

        {/* Social links */}
        <div className="flex items-center gap-2">
          {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} profile`}
              className="group flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.025] text-white/50 transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-300/30 hover:bg-purple-400/[0.08] hover:text-purple-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300/60"
            >
              <Icon size={15} />

              <span className="sr-only">{label}</span>
            </a>
          ))}

          <a
            href="#home"
            aria-label="Back to top"
            className="group flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.025] text-white/50 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-300/30 hover:bg-sky-400/[0.08] hover:text-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300/60"
          >
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
