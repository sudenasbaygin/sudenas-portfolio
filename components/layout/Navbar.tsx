"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "tech-stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;

      if (isAtBottom) {
        setActiveSection(navItems[navItems.length - 1].id);
        return;
      }

      const scrollPosition = window.scrollY + 180;

      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (!el) continue;

        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          setActiveSection(item.id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    const navbarOffset = 90;
    const y = el.getBoundingClientRect().top + window.scrollY - navbarOffset;
    window.scrollTo({
      top: y,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex justify-center px-3 pt-4 sm:px-4">
      <motion.nav
        aria-label="Primary navigation"
        initial={reduceMotion ? false : { opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`relative flex w-full max-w-[560px] items-center justify-between gap-1 rounded-full border px-2 py-2 shadow-2xl backdrop-blur-xl transition-all duration-500 ${isScrolled ? "border-white/[0.12] bg-[#1c1230]/75 shadow-[0_15px_50px_rgba(40,20,70,0.35)]" : "border-white/[0.08] bg-[#1c1230]/45 shadow-[0_10px_40px_rgba(40,20,70,0.18)]"}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px -z-10 rounded-full bg-gradient-to-r from-violet-500/[0.08] via-fuchsia-400/[0.06] to-sky-400/[0.06] blur-xl"
        />

        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              aria-current={isActive ? "location" : undefined}
              className={`group relative flex-1 cursor-pointer whitespace-nowrap rounded-full px-2.5 py-2 text-center text-[11px] font-medium tracking-wide outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-fuchsia-300/60 sm:px-3 sm:text-xs md:px-4 md:text-sm ${isActive ? "text-white" : "text-white/50 hover:text-white/90"}`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeNavIndicator"
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 380, damping: 30 }
                  }
                  className="absolute inset-0 -z-10 overflow-hidden rounded-full border border-fuchsia-300/15 bg-gradient-to-r from-violet-500/20 via-fuchsia-400/15 to-sky-400/10 shadow-[0_0_25px_rgba(192,132,252,0.12)]"
                >
                  <motion.span
                    className="absolute -right-2 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-fuchsia-300/20 blur-md"
                    animate={
                      reduceMotion
                        ? undefined
                        : { x: [-8, 8, -8], opacity: [0.3, 0.7, 0.3] }
                    }
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </motion.span>
              )}

              <span className="pointer-events-none absolute inset-0 rounded-full bg-fuchsia-400/[0.04] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-1 -top-1 text-fuchsia-200/70"
          animate={
            reduceMotion
              ? undefined
              : { rotate: [0, 12, -8, 0], scale: [1, 1.15, 1] }
          }
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Sparkles className="h-3 w-3" />
        </motion.div>
      </motion.nav>
    </header>
  );
}
