import type { CSSProperties } from "react";

type Star = {
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  pink?: boolean;
};

type DiamondStar = {
  x: number;
  y: number;
  delay: number;
};

const STAR_SETS: Record<
  "about" | "projects" | "stack" | "contact",
  { stars: Star[]; diamonds: DiamondStar[] }
> = {
  about: {
    stars: [
      { x: 6, y: 12, size: 2, delay: 0.3, duration: 4.0 },
      { x: 14, y: 38, size: 3, delay: 1.5, duration: 4.5 },
      { x: 22, y: 74, size: 2, delay: 0.9, duration: 3.7, pink: true },
      { x: 34, y: 18, size: 2, delay: 2.2, duration: 4.3 },
      { x: 46, y: 56, size: 3, delay: 0.6, duration: 4.8 },
      { x: 55, y: 10, size: 2, delay: 1.9, duration: 3.9 },
      { x: 64, y: 82, size: 2, delay: 2.6, duration: 4.4, pink: true },
      { x: 73, y: 26, size: 3, delay: 1.1, duration: 4.1 },
      { x: 84, y: 62, size: 2, delay: 0.4, duration: 4.6 },
      { x: 92, y: 16, size: 3, delay: 2.0, duration: 3.8 },
      { x: 95, y: 86, size: 2, delay: 1.3, duration: 4.2 },
    ],
    diamonds: [
      { x: 11, y: 64, delay: 0.4 },
      { x: 49, y: 28, delay: 1.6 },
      { x: 88, y: 44, delay: 1.0 },
    ],
  },
  projects: {
    stars: [
      { x: 4, y: 20, size: 2, delay: 0.5, duration: 4.2 },
      { x: 12, y: 68, size: 3, delay: 1.8, duration: 4.6 },
      { x: 20, y: 10, size: 2, delay: 1.1, duration: 3.8, pink: true },
      { x: 31, y: 88, size: 2, delay: 2.4, duration: 4.1 },
      { x: 43, y: 16, size: 3, delay: 0.7, duration: 4.5 },
      { x: 54, y: 48, size: 2, delay: 2.1, duration: 3.9 },
      { x: 63, y: 92, size: 2, delay: 0.2, duration: 4.7, pink: true },
      { x: 75, y: 14, size: 3, delay: 1.4, duration: 4.0 },
      { x: 86, y: 54, size: 2, delay: 2.7, duration: 4.3 },
      { x: 93, y: 28, size: 3, delay: 0.9, duration: 3.7 },
      { x: 96, y: 78, size: 2, delay: 1.6, duration: 4.4 },
    ],
    diamonds: [
      { x: 8, y: 42, delay: 0.8 },
      { x: 59, y: 12, delay: 1.9 },
      { x: 91, y: 66, delay: 0.3 },
    ],
  },
  stack: {
    stars: [
      { x: 5, y: 15, size: 2, delay: 0.2, duration: 3.9 },
      { x: 13, y: 78, size: 3, delay: 1.4, duration: 4.4, pink: true },
      { x: 24, y: 30, size: 2, delay: 2.3, duration: 4.1 },
      { x: 38, y: 88, size: 2, delay: 0.8, duration: 4.6 },
      { x: 48, y: 10, size: 3, delay: 1.7, duration: 3.8 },
      { x: 60, y: 62, size: 2, delay: 2.5, duration: 4.2 },
      { x: 71, y: 18, size: 2, delay: 0.5, duration: 4.5, pink: true },
      { x: 82, y: 80, size: 3, delay: 1.2, duration: 4.0 },
      { x: 90, y: 24, size: 2, delay: 2.0, duration: 3.7 },
      { x: 95, y: 58, size: 2, delay: 0.9, duration: 4.3 },
    ],
    diamonds: [
      { x: 9, y: 48, delay: 1.1 },
      { x: 67, y: 38, delay: 0.4 },
      { x: 93, y: 82, delay: 1.7 },
    ],
  },
  contact: {
    stars: [
      { x: 6, y: 18, size: 2, delay: 0.3, duration: 4.0 },
      { x: 16, y: 72, size: 3, delay: 1.2, duration: 4.5, pink: true },
      { x: 27, y: 12, size: 2, delay: 2.1, duration: 3.8 },
      { x: 40, y: 86, size: 2, delay: 0.7, duration: 4.4 },
      { x: 53, y: 16, size: 3, delay: 1.8, duration: 4.1 },
      { x: 66, y: 78, size: 2, delay: 0.5, duration: 4.6, pink: true },
      { x: 77, y: 22, size: 3, delay: 2.4, duration: 3.9 },
      { x: 88, y: 64, size: 2, delay: 1.4, duration: 4.2 },
      { x: 94, y: 28, size: 2, delay: 0.9, duration: 3.7 },
      { x: 96, y: 84, size: 3, delay: 1.9, duration: 4.3 },
    ],
    diamonds: [
      { x: 11, y: 44, delay: 0.6 },
      { x: 58, y: 90, delay: 1.5 },
      { x: 90, y: 14, delay: 0.9 },
    ],
  },
};

type StarfieldProps = {
  variant: keyof typeof STAR_SETS;
  reduceMotion?: boolean;
};

export default function Starfield({
  variant,
  reduceMotion = false,
}: StarfieldProps) {
  const { stars, diamonds } = STAR_SETS[variant];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {stars.map((star, index) => (
        <span
          key={`star-${variant}-${index}`}
          className={`absolute rounded-full ${
            star.pink
              ? "bg-pink-200 shadow-[0_0_11px_3px_rgba(244,114,182,0.34)]"
              : "bg-purple-100 shadow-[0_0_9px_3px_rgba(233,213,255,0.28)]"
          } ${index % 2 === 1 ? "hidden sm:block" : ""} ${
            reduceMotion ? "opacity-45" : "animate-twinkle"
          }`}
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

      {diamonds.map((star, index) => (
        <span
          key={`diamond-${variant}-${index}`}
          className={`absolute h-2 w-2 rotate-45 bg-fuchsia-100/80 shadow-[0_0_14px_4px_rgba(244,114,182,0.35)] ${
            reduceMotion ? "opacity-50" : "animate-twinkle-diamond"
          }`}
          style={
            {
              left: `${star.x}%`,
              top: `${star.y}%`,
              "--twinkle-delay": `${star.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
