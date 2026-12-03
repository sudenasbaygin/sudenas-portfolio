"use client";

import Image from "next/image";
import { useRef, type MouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { MapPin, GraduationCap, Rocket, Code2, Terminal } from "lucide-react";

type ProfileCardProps = {
  reduceMotion: boolean;
};

const springConfig = {
  stiffness: 150,
  damping: 18,
  mass: 0.6,
};

export default function ProfileCard({ reduceMotion }: ProfileCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);

  const translateX = useTransform(rotateY, [-9, 9], [-6, 6]);
  const translateY = useTransform(rotateX, [-9, 9], [6, -6]);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (reduceMotion || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();

    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    rawRotateY.set(px * 12);
    rawRotateX.set(-py * 12);
  }

  function handleMouseLeave() {
    rawRotateX.set(0);
    rawRotateY.set(0);
  }

  return (
    <div className="relative mx-auto w-full max-w-[420px] [perspective:1200px]">
      {/* BACK CARD */}
      <div
        aria-hidden="true"
        className={`absolute -right-4 top-4 h-[93%] w-[96%] rotate-[5deg] rounded-[28px] border border-fuchsia-300/20 bg-gradient-to-br from-fuchsia-400/[0.18] via-purple-400/[0.12] to-pink-300/[0.08] shadow-[0_30px_80px_-25px_rgba(217,70,239,0.45)] backdrop-blur-md ${reduceMotion ? "" : "animate-dreamy-float"}`}
      >
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-fuchsia-300/15 blur-3xl" />

        <span
          className={`absolute right-7 top-7 h-2 w-2 rounded-full bg-fuchsia-200/70 shadow-[0_0_14px_5px_rgba(244,114,182,0.35)] ${reduceMotion ? "opacity-70" : "animate-twinkle"}`}
        />

        <div className="absolute -bottom-10 left-10 h-28 w-36 rounded-full bg-purple-400/10 blur-3xl" />
      </div>

      {/* MAIN CARD (3D Tilt preserved) */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          reduceMotion
            ? { rotate: -2 }
            : {
                rotateX,
                rotateY,
                x: translateX,
                y: translateY,
                rotate: -2,
              }
        }
        className="relative z-10 rounded-[28px] border border-white/10 bg-[#160b26]/75 p-2 shadow-[0_30px_80px_-20px_rgba(168,85,247,0.55)] backdrop-blur-lg md:backdrop-blur-xl [transform-style:preserve-3d]"
      >
        <div className="pointer-events-none absolute -inset-1 -z-10 rounded-[30px] bg-gradient-to-br from-fuchsia-500/25 via-purple-500/10 to-sky-400/15 blur-xl" />

        {/* PHOTO — LCP image, prioritized & optimized WebP */}
        <div className="relative h-[300px] w-full overflow-hidden rounded-[22px] sm:h-[360px]">
          <Image
            src="/images/profil.webp"
            alt="Sudenas Baygın portrait"
            fill
            priority
            fetchPriority="high"
            quality={82}
            sizes="(max-width: 640px) 88vw, 420px"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-tr from-purple-950/30 via-transparent to-fuchsia-300/10" />

          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#160b26] via-[#160b26]/45 to-transparent" />

          <div
            aria-hidden="true"
            className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-purple-950/45 backdrop-blur-md"
          >
            <Terminal className="h-4 w-4 text-fuchsia-200" />
          </div>
        </div>

        {/* GLASS INFORMATION CARD */}
        <div className="relative -mt-1 overflow-hidden rounded-[20px] border border-white/[0.08] bg-white/[0.055] px-5 pb-5 pt-4 backdrop-blur-md md:backdrop-blur-xl">
          <div className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-fuchsia-400/10 blur-3xl" />

          <div className="pointer-events-none absolute -left-16 bottom-0 h-24 w-32 rounded-full bg-purple-400/10 blur-3xl" />

          <h2 className="relative text-lg font-semibold text-white">
            Sudenas Baygın
          </h2>

          <p className="relative mt-0.5 text-sm text-fuchsia-100/70">
            Computer Engineering Student
          </p>

          <div className="relative mt-3 space-y-2 border-t border-white/10 pt-3">
            <InfoRow icon={MapPin} label="Sivas, Türkiye" />
            <InfoRow
              icon={GraduationCap}
              label="Sivas Cumhuriyet Univ. · 3rd Year"
            />
            <InfoRow icon={Rocket} label="Open to Opportunities" />
          </div>
        </div>

        {/* GLASS BUBBLE */}
        <div aria-hidden="true" className="absolute -bottom-7 -right-7 z-30">
          <div
            className={`relative grid h-[70px] w-[70px] place-items-center overflow-hidden rounded-full border border-white/25 bg-white/[0.07] shadow-[0_12px_40px_rgba(168,85,247,0.28)] backdrop-blur-lg ${reduceMotion ? "" : "animate-dreamy-float"}`}
          >
            <div className="pointer-events-none absolute -left-2 -top-4 h-9 w-16 rotate-[-25deg] rounded-full bg-white/20 blur-md" />

            <div className="pointer-events-none absolute inset-2 rounded-full bg-gradient-to-br from-fuchsia-300/15 via-purple-400/10 to-sky-300/10 blur-sm" />

            <Code2 className="relative z-10 h-6 w-6 text-fuchsia-100 drop-shadow-[0_0_10px_rgba(244,114,182,0.8)]" />

            <span className="absolute right-4 top-4 h-1.5 w-1.5 rounded-full bg-white/80 shadow-[0_0_8px_3px_rgba(255,255,255,0.45)]" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
}: {
  icon: typeof MapPin;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2 text-sm text-white/70">
      <Icon className="h-4 w-4 shrink-0 text-fuchsia-400" />
      <span>{label}</span>
    </div>
  );
}
