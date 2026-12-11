import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MICROCOPY } from "@/data/zenerixData";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="min-h-screen flex flex-col items-center justify-center px-6 py-32 text-center"
    >
      <div className="text-[11px] uppercase tracking-[0.22em] text-[#06D6A0] mb-5">
        404 — Page Not Found
      </div>
      <h1 className="font-serif text-[clamp(2.8rem,6vw,5.2rem)] font-light leading-[1.03] tracking-[-0.025em] text-[#E6FBF6] max-w-3xl mb-6">
        {MICROCOPY.notFoundHeading}
      </h1>
      <p className="text-[15.5px] leading-relaxed text-[#8AA49E] max-w-md mb-10">
        {MICROCOPY.notFoundDescription}
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#06D6A0] text-[#070A09] text-xs font-medium uppercase tracking-[0.14em] hover:bg-[#09D5A0] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        {MICROCOPY.notFoundButton}
      </Link>
    </main>
  );
}
