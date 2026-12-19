import { MICROCOPY } from "@/data/zenerixData";

export default function Loading() {
  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col items-center justify-center px-6">
      <div className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-3">
        {MICROCOPY.loadingScreen}
      </div>
      <div className="text-[10px] uppercase tracking-[0.28em] text-brand mb-6">
        ZENERIX STUDIO
      </div>
      <div className="w-40 h-[1px] bg-ink/15 overflow-hidden relative">
        <div className="absolute inset-y-0 left-0 w-1/2 bg-brand animate-pulse" />
      </div>
    </div>
  );
}
