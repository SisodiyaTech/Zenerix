"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus, Sparkles } from "lucide-react";
import { FAQS } from "@/data/zenerixData";

gsap.registerPlugin(ScrollTrigger);

export default function FAQSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openItem, setOpenItem] = useState<number | null>(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set([".faq-left", ".faq-item"], { x: 0, y: 0, opacity: 1 });
        return;
      }

      gsap.fromTo(
        ".faq-left",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".faq-item",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".faq-list",
            start: "top 85%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="py-14 sm:py-16 md:py-24 border-t border-[#E6FBF6]/10 relative overflow-x-clip"
      id="faq"
      ref={sectionRef}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          <div className="faq-left lg:col-span-5" style={{ opacity: 0 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#06D6A0]/10 border border-[#06D6A0]/20 text-[0.68rem] uppercase tracking-widest text-[#06D6A0] mb-3">
              <Sparkles size={11} />
              <span>FAQ</span>
            </div>
            <h2 className="font-serif text-[clamp(2.15rem,5vw,3.75rem)] font-light tracking-tight leading-[1.08] text-[#E6FBF6] mb-5">
              Common
              <br />
              <em className="italic text-[#06D6A0]">Questions</em>
            </h2>
            <p className="text-sm sm:text-base text-[#8AA49E] leading-relaxed max-w-md">
              Everything you need to know about our services, 5-step process,
              and how we work together. Reach out directly for tailored guidance.
            </p>
          </div>

          <div className="faq-list lg:col-span-7 divide-y divide-[#E6FBF6]/10 border-y border-[#E6FBF6]/10">
            {FAQS.map((item, i) => {
              const isOpen = openItem === i;
              return (
                <div
                  key={item.q}
                  className="faq-item group transition-colors"
                  style={{ opacity: 0 }}
                >
                  <div
                    className="flex justify-between items-center py-5 sm:py-6 cursor-pointer select-none gap-4"
                    onClick={() => setOpenItem((prev) => (prev === i ? null : i))}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setOpenItem((prev) => (prev === i ? null : i));
                      }
                    }}
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-lg sm:text-xl font-normal text-[#E6FBF6] group-hover:text-[#06D6A0] transition-colors">
                      {item.q}
                    </span>
                    <div
                      className={`w-7 h-7 rounded-full border border-[#E6FBF6]/10 flex items-center justify-center text-[#8AA49E] group-hover:text-[#06D6A0] group-hover:border-[#06D6A0]/30 transition-transform duration-300 flex-shrink-0 ${
                        isOpen
                          ? "rotate-45 text-[#06D6A0] bg-[#06D6A0]/10"
                          : ""
                      }`}
                    >
                      <Plus size={14} />
                    </div>
                  </div>
                  {isOpen && (
                    <p className="pb-6 text-sm text-[#8AA49E] leading-relaxed pr-8">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
