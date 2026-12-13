"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, RotateCw, Sparkles } from "lucide-react";
import { PROCESS_DATA } from "@/data/zenerixData";

gsap.registerPlugin(ScrollTrigger);

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const slotsRef = useRef<(HTMLDivElement | null)[]>([]);
  const flippersRef = useRef<(HTMLDivElement | null)[]>([]);
  const frontRefs = useRef<(HTMLDivElement | null)[]>([]);
  const backRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lastPointerTypeRef = useRef<string>("mouse");
  const reducedMotionRef = useRef(false);
  const [activeCard, setActiveCard] = useState<number | null>(null);

  const animateFlip = useCallback((index: number, toBack: boolean) => {
    const flipper = flippersRef.current[index];
    const front = frontRefs.current[index];
    const back = backRefs.current[index];
    if (!flipper) return;

    if (reducedMotionRef.current) {
      if (front && back) {
        gsap.to(front, {
          opacity: toBack ? 0 : 1,
          duration: 0.2,
          overwrite: "auto",
        });
        gsap.to(back, {
          opacity: toBack ? 1 : 0,
          duration: 0.2,
          overwrite: "auto",
        });
      }
      return;
    }

    gsap.to(flipper, {
      rotateY: toBack ? 180 : 0,
      scale: toBack ? 1.02 : 1,
      duration: 0.7,
      ease: "power3.out",
      overwrite: "auto",
    });
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    reducedMotionRef.current = prefersReduced;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set([titleRef.current, ...slotsRef.current.filter(Boolean)], {
          y: 0,
          opacity: 1,
        });
        backRefs.current.forEach((back) => {
          if (back) gsap.set(back, { rotateY: 0, opacity: 0 });
        });
        return;
      }

      flippersRef.current.forEach((flipper) => {
        if (flipper) {
          gsap.set(flipper, {
            transformStyle: "preserve-3d",
            transformOrigin: "center center",
            rotateY: 0,
          });
        }
      });

      gsap.fromTo(
        titleRef.current,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      slotsRef.current.forEach((slot, i) => {
        if (!slot) return;
        gsap.fromTo(
          slot,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            delay: (i % 5) * 0.08,
            scrollTrigger: {
              trigger: slot,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePointerEnter = (
    index: number,
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    lastPointerTypeRef.current = e.pointerType;
    if (e.pointerType === "touch") return;
    setActiveCard(index);
    animateFlip(index, true);
  };

  const handlePointerLeave = (
    index: number,
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    if (e.pointerType === "touch") return;
    setActiveCard((prev) => (prev === index ? null : prev));
    animateFlip(index, false);
  };

  const handleToggle = (index: number) => {
    setActiveCard((prev) => {
      const next = prev === index ? null : index;
      if (prev !== null && prev !== index) {
        animateFlip(prev, false);
      }
      animateFlip(index, next === index);
      return next;
    });
  };

  return (
    <section
      className="py-14 sm:py-16 md:py-24 border-t border-[#E6FBF6]/10 relative"
      id="process"
      ref={sectionRef}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
        <div ref={titleRef} style={{ opacity: 0 }} className="mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#06D6A0]/10 border border-[#06D6A0]/20 text-[0.68rem] uppercase tracking-widest text-[#06D6A0] mb-3">
            <Sparkles size={11} />
            <span>{PROCESS_DATA.badge}</span>
          </div>
          <h2 className="font-serif text-[clamp(2.15rem,5vw,3.75rem)] font-light tracking-tight leading-[1.08] text-[#E6FBF6]">
            {PROCESS_DATA.titlePrefix}{" "}
            <em className="italic text-[#06D6A0]">
              {PROCESS_DATA.titleAccent}
            </em>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 lg:gap-6 items-stretch">
          {PROCESS_DATA.steps.map((step, i) => {
            const isFlipped = activeCard === i;
            return (
              <div
                key={step.step}
                ref={(el) => {
                  slotsRef.current[i] = el;
                }}
                style={{ opacity: 0, perspective: "1200px" }}
                role="button"
                tabIndex={0}
                aria-pressed={isFlipped}
                aria-label={`${step.step} ${step.title} — flip card for deliverables`}
                onPointerDown={(e) => {
                  lastPointerTypeRef.current = e.pointerType;
                }}
                onPointerEnter={(e) => handlePointerEnter(i, e)}
                onPointerLeave={(e) => handlePointerLeave(i, e)}
                onClick={() => {
                  if (lastPointerTypeRef.current === "touch") {
                    handleToggle(i);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleToggle(i);
                  }
                }}
                onBlur={() => {
                  if (isFlipped) {
                    setActiveCard(null);
                    animateFlip(i, false);
                  }
                }}
                className="relative min-h-[275px] sm:min-h-[290px] xl:min-h-[310px] h-full cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06D6A0]/60 rounded-xl sm:[&:nth-child(5)]:col-span-2 lg:[&:nth-child(5)]:col-span-1"
              >
                <div
                  ref={(el) => {
                    flippersRef.current[i] = el;
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="relative w-full h-full will-change-transform"
                >
                  {/* Front Face */}
                  <div
                    ref={(el) => {
                      frontRefs.current[i] = el;
                    }}
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      transform: "rotateY(0deg)",
                    }}
                    className="relative w-full h-full bg-[#0E1513] border border-[#E6FBF6]/10 rounded-xl p-5 sm:p-6 flex flex-col justify-between transition-colors duration-300 hover:border-[#06D6A0]/35"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-full bg-[#06D6A0]/10 border border-[#06D6A0]/30 text-[#06D6A0] font-mono text-sm font-semibold flex items-center justify-center">
                          {step.step}
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-[#4D645E]">
                          <RotateCw className="w-3 h-3" />
                          <span className="hidden sm:inline">Hover</span>
                          <span className="sm:hidden">Tap</span>
                        </span>
                      </div>

                      <h3 className="font-serif text-2xl font-light text-[#E6FBF6] mb-3">
                        {step.title}
                      </h3>
                      <p className="text-sm text-[#8AA49E] leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-[#E6FBF6]/8 flex items-center justify-between text-[11px] font-mono text-[#8AA49E]">
                      <span>Phase {step.step}</span>
                      <span className="text-[#06D6A0]">Details ↻</span>
                    </div>
                  </div>

                  {/* Back Face */}
                  <div
                    ref={(el) => {
                      backRefs.current[i] = el;
                    }}
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                    className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#0C4137]/55 via-[#0E1513] to-[#070A09] border border-[#06D6A0]/45 rounded-xl p-5 sm:p-6 flex flex-col justify-between shadow-[0_22px_45px_-16px_rgba(6,214,160,0.28)] overflow-hidden"
                  >
                    <div
                      className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-[#06D6A0]/15 blur-2xl"
                      aria-hidden="true"
                    />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#06D6A0] font-semibold">
                          Step {step.step} • {step.title}
                        </span>
                        <span className="w-2 h-2 rounded-full bg-[#06D6A0] shadow-[0_0_8px_#06D6A0]" />
                      </div>

                      <p className="text-[11px] uppercase tracking-widest text-[#8AA49E] mb-3">
                        Key Focus
                      </p>

                      <ul className="space-y-2.5 list-none">
                        {step.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[13px] text-[#E6FBF6] leading-snug"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#06D6A0] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative z-10 pt-3.5 mt-3 border-t border-[#06D6A0]/25">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#06D6A0] mb-0.5">
                        Outcome
                      </div>
                      <p className="text-xs text-[#E6FBF6] font-medium">
                        {step.outcome}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
