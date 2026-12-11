import { MICROCOPY } from "@/data/zenerixData";

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#070A09] text-[#E6FBF6] flex flex-col items-center justify-center px-6">
      <div className="font-serif text-2xl sm:text-3xl font-light tracking-tight text-[#E6FBF6] mb-3">
        {MICROCOPY.loadingScreen}
      </div>
      <div className="text-[10px] uppercase tracking-[0.28em] text-[#06D6A0] mb-6">
        ZENERIX STUDIO
      </div>
      <div className="w-40 h-[1px] bg-[#E6FBF6]/15 overflow-hidden relative">
        <div className="absolute inset-y-0 left-0 w-1/2 bg-[#06D6A0] animate-pulse" />
      </div>
    </div>
  );
}
