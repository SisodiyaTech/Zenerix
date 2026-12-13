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
  const glaresRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const cleanups: Array<() => void> = [];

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

      const allowHoverTilt = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
      ).matches;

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

        if (!allowHoverTilt) return;

        gsap.set(step, {
          transformPerspective: 1000,
          transformStyle: "preserve-3d",
        });

        const rotXTo = gsap.quickTo(step, "rotateX", {
          duration: 0.45,
          ease: "power3.out",
        });
        const rotYTo = gsap.quickTo(step, "rotateY", {
          duration: 0.45,
          ease: "power3.out",
        });
        const scaleTo = gsap.quickTo(step, "scale", {
          duration: 0.45,
          ease: "power3.out",
        });
        const zTo = gsap.quickTo(step, "z", {
          duration: 0.45,
          ease: "power3.out",
        });

        const glare = glaresRef.current[i];
        const glareXTo = glare
          ? gsap.quickTo(glare, "x", { duration: 0.35, ease: "power2.out" })
          : null;
        const glareYTo = glare
          ? gsap.quickTo(glare, "y", { duration: 0.35, ease: "power2.out" })
          : null;
        const glareOpacityTo = glare
          ? gsap.quickTo(glare, "opacity", {
              duration: 0.35,
              ease: "power2.out",
            })
          : null;

        const onPointerMove = (e: PointerEvent) => {
          if (e.pointerType === "touch") return;
          const rect = step.getBoundingClientRect();
          if (!rect.width || !rect.height) return;

          const relX = e.clientX - rect.left;
          const relY = e.clientY - rect.top;
          const nx = relX / rect.width - 0.5;
          const ny = relY / rect.height - 0.5;

          rotXTo(-ny * 16);
          rotYTo(nx * 18);
          scaleTo(1.03);
          zTo(18);

          if (glareXTo && glareYTo && glareOpacityTo) {
            glareXTo(relX);
            glareYTo(relY);
            glareOpacityTo(1);
          }
        };

        const onPointerLeave = () => {
          rotXTo(0);
          rotYTo(0);
          scaleTo(1);
          zTo(0);
          if (glareOpacityTo) glareOpacityTo(0);
        };

        step.addEventListener("pointermove", onPointerMove);
        step.addEventListener("pointerleave", onPointerLeave);
        cleanups.push(() => {
          step.removeEventListener("pointermove", onPointerMove);
          step.removeEventListener("pointerleave", onPointerLeave);
        });
      });
    }, sectionRef);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 lg:gap-6 [perspective:1100px]">
          {PROCESS_DATA.steps.map((step, i) => (
            <div
              key={step.step}
              className="group bg-[#0E1513] border border-[#E6FBF6]/10 rounded-xl p-6 sm:p-7 flex flex-col relative transition-[border-color,box-shadow] duration-300 hover:border-[#06D6A0]/40 hover:shadow-[0_22px_45px_-16px_rgba(6,214,160,0.22)] will-change-transform sm:[&:nth-child(5)]:col-span-2 lg:[&:nth-child(5)]:col-span-1"
              ref={(el) => {
                stepsRef.current[i] = el;
              }}
              style={{ opacity: 0, transformStyle: "preserve-3d" }}
            >
              {/* Dynamic 3D cursor spotlight glare */}
              <div
                className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none"
                aria-hidden="true"
              >
                <div
                  ref={(el) => {
                    glaresRef.current[i] = el;
                  }}
                  style={{ opacity: 0 }}
                  className="w-56 h-56 -ml-28 -mt-28 rounded-full bg-[radial-gradient(circle,rgba(6,214,160,0.18)_0%,rgba(6,214,160,0.06)_40%,transparent_70%)] blur-md"
                />
              </div>

              <div
                className="w-12 h-12 rounded-full bg-[#06D6A0]/10 border border-[#06D6A0]/30 text-[#06D6A0] font-mono text-sm font-semibold flex items-center justify-center mb-6 transition-colors duration-300 group-hover:bg-[#06D6A0]/20 group-hover:border-[#06D6A0]/60"
                style={{ transform: "translateZ(28px)" }}
              >
                {step.step}
              </div>

              <h3
                className="font-serif text-2xl font-light text-[#E6FBF6] mb-3 transition-colors duration-300 group-hover:text-[#06D6A0]"
                style={{ transform: "translateZ(20px)" }}
              >
                {step.title}
              </h3>
              <p
                className="text-sm text-[#8AA49E] leading-relaxed"
                style={{ transform: "translateZ(12px)" }}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
