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
          <span className="font-serif text-xl sm:text-2xl font-light italic text-[#8AA49E] tracking-wide">
            {item}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#06D6A0] shadow-[0_0_8px_#06D6A0] flex-shrink-0" />
        </div>
      ))}
    </div>
  );
}

export default function ReelBand() {
  return (
    <div className="py-5 overflow-hidden border-y border-[#E6FBF6]/10 bg-[#0E1513]">
      <div className="flex gap-12 w-max animate-marquee">
        <ReelSet />
        <ReelSet hidden />
      </div>
    </div>
  );
}
