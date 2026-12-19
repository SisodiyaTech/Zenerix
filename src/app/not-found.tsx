import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MICROCOPY } from "@/data/zenerixData";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="min-h-screen flex flex-col items-center justify-center px-6 py-32 text-center"
    >
      <div className="text-[11px] uppercase tracking-[0.22em] text-brand mb-5">
        404 — Page Not Found
      </div>
      <h1 className="font-display text-[clamp(2.8rem,6vw,5.2rem)] font-semibold leading-[1.03] tracking-[-0.025em] text-ink max-w-3xl mb-6">
        {MICROCOPY.notFoundHeading}
      </h1>
      <p className="text-[15.5px] leading-relaxed text-ink-muted max-w-md mb-10">
        {MICROCOPY.notFoundDescription}
      </p>
      <Link
        href="/"
        className="theme-cta-btn inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-brand text-brand-ink text-xs font-medium uppercase tracking-[0.14em] hover:bg-brand-hover transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        {MICROCOPY.notFoundButton}
      </Link>
    </main>
  );
}
