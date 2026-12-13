"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";
import { INTRO_DATA, WHY_ZENERIX } from "@/data/zenerixData";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set([leftRef.current, rightRef.current], {
        x: 0,
        y: 0,
        opacity: 1,
      });
    });

    if (!prefersReduced) {
      mm.add("(min-width: 1024px)", () => {
        gsap.fromTo(
          leftRef.current,
          { x: -36, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          rightRef.current,
          { x: 36, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            delay: 0.15,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      });

      mm.add("(max-width: 1023px)", () => {
        gsap.fromTo(
          [leftRef.current, rightRef.current],
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      });
    }

    return () => mm.revert();
  }, []);

  return (
    <section
      className="py-14 sm:py-16 md:py-24 border-t border-[#E6FBF6]/10 relative overflow-x-clip"
      id="about"
      ref={sectionRef}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left Column — Content */}
          <div ref={leftRef} style={{ opacity: 0 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#06D6A0]/10 border border-[#06D6A0]/20 text-[0.68rem] uppercase tracking-widest text-[#06D6A0] mb-4">
              <Sparkles size={11} />
              <span>{INTRO_DATA.badge}</span>
            </div>

            <h2 className="font-serif text-[clamp(2.15rem,5vw,3.75rem)] font-light tracking-tight leading-[1.08] text-[#E6FBF6] mb-6">
              {INTRO_DATA.titleLine1}
              <br />
              <em className="italic text-[#06D6A0]">
                {INTRO_DATA.titleAccent}
              </em>
            </h2>

            <p className="text-sm sm:text-base text-[#8AA49E] leading-relaxed mb-4">
              {INTRO_DATA.paragraphs[0]}{" "}
              <strong className="text-white font-medium">
                {INTRO_DATA.paragraphs[1]}
              </strong>
            </p>

            <p className="text-sm sm:text-base text-[#8AA49E] leading-relaxed mb-6">
              {INTRO_DATA.paragraphs.slice(2).filter(Boolean).join(" ")}
            </p>

            <div className="p-5 border-l-2 border-[#06D6A0] bg-[#0E1513] rounded-r-lg mb-8">
              <p className="font-serif text-lg italic text-[#E6FBF6]">
                &ldquo;{INTRO_DATA.quote}&rdquo;
              </p>
            </div>

            <p className="text-xs font-semibold uppercase tracking-widest text-[#06D6A0] mb-3">
              {INTRO_DATA.whyLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {WHY_ZENERIX.points.map((pt) => (
                <span
                  key={pt.title}
                  className="text-xs text-[#8AA49E] bg-[#141E1B] border border-[#E6FBF6]/10 px-3 py-1 rounded-md"
                  title={pt.description}
                >
                  {pt.title}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column — Visual Card */}
          <div
            ref={rightRef}
            style={{ opacity: 0 }}
            className="flex justify-center"
          >
            <div className="relative rounded-2xl overflow-hidden border border-[#06D6A0]/20 shadow-[0_20px_50px_rgba(6,214,160,0.15)] w-full max-w-md lg:max-w-lg group">
              <picture>
                <source srcSet="/brand/hero-poster.webp" type="image/webp" />
                <img
                  src="/brand/hero-poster.png"
                  alt="Zenerix Futuristic Emerald Identity"
                  className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  width={1122}
                  height={1402}
                />
              </picture>
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 bg-gradient-to-t from-[#070A09] via-[#070A09]/80 to-transparent flex justify-between items-end gap-3">
                <div className="min-w-0">
                  <div className="font-serif text-lg sm:text-xl font-normal text-white">
                    ZENERIX
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-widest text-[#06D6A0]">
                    Technology. Creativity. Possibilities.
                  </div>
                </div>
                <img
                  src="/brand/logo-mark.png"
                  alt="Zenerix"
                  loading="lazy"
                  decoding="async"
                  width={40}
                  height={40}
                  className="h-9 max-h-9 w-auto max-w-[40px] object-contain drop-shadow-[0_0_10px_rgba(6,214,160,0.5)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
