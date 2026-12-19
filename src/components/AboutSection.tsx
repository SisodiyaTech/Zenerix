"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";
import { ABOUT_DATA } from "@/data/zenerixData";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const cleanups: Array<() => void> = [];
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

      const card = cardRef.current;
      const allowHoverTilt = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
      ).matches;

      if (card && allowHoverTilt) {
        gsap.set(card, { transformPerspective: 1100 });
        const rotXTo = gsap.quickTo(card, "rotateX", {
          duration: 0.45,
          ease: "power3.out",
        });
        const rotYTo = gsap.quickTo(card, "rotateY", {
          duration: 0.45,
          ease: "power3.out",
        });

        const onPointerMove = (e: PointerEvent) => {
          if (e.pointerType === "touch") return;
          const rect = card.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          rotXTo(-ny * 8);
          rotYTo(nx * 10);
        };

        const onPointerLeave = () => {
          rotXTo(0);
          rotYTo(0);
        };

        card.addEventListener("pointermove", onPointerMove);
        card.addEventListener("pointerleave", onPointerLeave);
        cleanups.push(() => {
          card.removeEventListener("pointermove", onPointerMove);
          card.removeEventListener("pointerleave", onPointerLeave);
        });
      }
    }

    return () => {
      cleanups.forEach((fn) => fn());
      mm.revert();
    };
  }, []);

  return (
    <section
      className="py-14 sm:py-16 md:py-24 border-t border-ink/10 relative overflow-x-clip"
      id="about"
      ref={sectionRef}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column — Content */}
          <div ref={leftRef} style={{ opacity: 0 }} className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 pb-1.5 border-b border-brand/50 text-[0.68rem] font-semibold uppercase tracking-widest text-brand mb-4">
              <Sparkles size={11} />
              <span>{ABOUT_DATA.badge}</span>
            </div>

            <h2 className="font-display text-[clamp(2.15rem,5vw,3.75rem)] font-medium tracking-tight leading-[1.08] text-ink mb-6">
              {ABOUT_DATA.titlePrefix}
              <br />
              <em className="italic text-brand">
                {ABOUT_DATA.titleAccent}
              </em>
            </h2>

            <p className="text-base sm:text-lg text-ink/90 [.light_&]:text-ink font-normal leading-relaxed mb-5">
              {ABOUT_DATA.lead}
            </p>

            <div className="space-y-4 text-sm sm:text-base text-ink-muted leading-relaxed mb-8">
              {ABOUT_DATA.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="p-5 bg-surface [.light_&]:bg-[#D1F3DD]/40 border border-ink/12 border-l-[3px] border-l-brand [.light_&]:border-l-[#1BC88C] rounded-r-lg [box-shadow:var(--card-shadow)]">
              <p className="font-display text-lg sm:text-xl font-medium italic text-ink">
                {ABOUT_DATA.signature}
              </p>
            </div>
          </div>

          {/* Right Column — Brand Visual Card */}
          <div
            ref={rightRef}
            style={{ opacity: 0 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div
              ref={cardRef}
              className="relative rounded-2xl overflow-hidden border border-brand/25 [box-shadow:var(--card-shadow)] w-full max-w-md lg:max-w-lg group will-change-transform"
            >
              <picture>
                <source srcSet="/brand/hero-poster.webp" type="image/webp" />
                <img
                  src="/brand/hero-poster.png"
                  alt="Zenerix — Ideas Into Impact"
                  className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  width={1122}
                  height={1402}
                />
              </picture>
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 bg-gradient-to-t from-[#070A09] via-[#070A09]/80 [.light_&]:from-[#1A1A1A] [.light_&]:via-[#1A1A1A]/85 to-transparent flex justify-between items-end gap-3">
                <div className="min-w-0">
                  <div className="font-display text-lg sm:text-xl font-medium text-white">
                    ZENERIX
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-widest text-[#06D6A0] [.light_&]:text-[#1BC88C]">
                    Ideas Into Impact.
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
