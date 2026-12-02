import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[85svh] w-full items-center justify-center px-6 py-24 text-white">
      <div className="glass-card relative max-w-lg rounded-[28px] border border-white/10 p-8 text-center sm:p-10">
        <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-fuchsia-300/20 bg-white/[0.04] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-fuchsia-200">
          <Sparkles className="h-3.5 w-3.5" />
          404 · Page Not Found
        </div>

        <h1 className="bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
          Lost in Orbit
        </h1>

        <p className="mt-4 text-sm leading-7 text-white/60 sm:text-base">
          The page you are looking for does not exist or may have been moved.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 px-6 text-sm font-medium text-white shadow-[0_10px_30px_-8px_rgba(217,70,239,0.55)] transition-transform duration-300 hover:-translate-y-0.5"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
