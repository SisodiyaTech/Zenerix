import React from "react";

const REEL_ITEMS = [
  "Technology Solutions",
  "Video Production & Editing",
  "Digital Marketing",
  "Creative & Branding",
  "AI & Automation",
  "Website Development",
  "AI UGC Ads",
  "SEO Optimization",
];

function ReelSet({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex items-center gap-12 flex-shrink-0"
    >
      {REEL_ITEMS.map((item) => (
        <div
          key={item}
          className="flex items-center gap-12 flex-shrink-0 whitespace-nowrap"
        >
          <span className="font-display text-xl sm:text-2xl font-semibold italic text-ink-muted tracking-tight">
            {item}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-brand shadow-[0_0_8px_var(--accent)] flex-shrink-0" />
        </div>
      ))}
    </div>
  );
}

export default function ReelBand() {
  return (
    <div className="py-5 overflow-hidden border-y border-ink/10 bg-surface transition-colors">
      <div className="flex gap-12 w-max animate-marquee">
        <ReelSet />
        <ReelSet hidden />
      </div>
    </div>
  );
}
