"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";
import { PROCESS_DATA } from "@/data/zenerixData";

gsap.registerPlugin(ScrollTrigger);

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set([titleRef.current, ...stepsRef.current.filter(Boolean)], {
          y: 0,
          opacity: 1,
        });
        return;
      }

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

      stepsRef.current.forEach((step, i) => {
        if (!step) return;
        gsap.fromTo(
          step,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            delay: (i % 5) * 0.08,
            scrollTrigger: {
              trigger: step,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 lg:gap-6">
          {PROCESS_DATA.steps.map((step, i) => (
            <div
              key={step.step}
              className="bg-[#0E1513] border border-[#E6FBF6]/10 rounded-xl p-6 sm:p-7 flex flex-col relative transition-all duration-300 hover:border-[#06D6A0]/30 hover:-translate-y-1 sm:[&:nth-child(5)]:col-span-2 lg:[&:nth-child(5)]:col-span-1"
              ref={(el) => {
                stepsRef.current[i] = el;
              }}
              style={{ opacity: 0 }}
            >
              <div className="w-12 h-12 rounded-full bg-[#06D6A0]/10 border border-[#06D6A0]/30 text-[#06D6A0] font-mono text-sm font-semibold flex items-center justify-center mb-6">
                {step.step}
              </div>

              <h3 className="font-serif text-2xl font-light text-[#E6FBF6] mb-3">
                {step.title}
              </h3>
              <p className="text-sm text-[#8AA49E] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
