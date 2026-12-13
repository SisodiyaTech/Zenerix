"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { HERO_DATA } from "@/data/zenerixData";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLSpanElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(
          [eyebrowRef.current, actionsRef.current, scrollRef.current],
          { opacity: 1, y: 0 }
        );
        gsap.set([line1Ref.current, line2Ref.current, subRef.current], {
          y: 0,
        });
        return;
      }

      const tl = gsap.timeline({ delay: 0.75 });

      tl.to(eyebrowRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease: "power3.out",
      })
        .to(
          [line1Ref.current, line2Ref.current],
          {
            y: 0,
            duration: 1.0,
            stagger: 0.12,
            ease: "power4.out",
          },
          "-=0.4"
        )
        .to(
          subRef.current,
          { y: 0, duration: 0.8, ease: "power3.out" },
          "-=0.55"
        )
        .to(
          actionsRef.current,
          { opacity: 1, y: 0, duration: 0.75, ease: "power3.out" },
          "-=0.45"
        )
        .to(
          scrollRef.current,
          { opacity: 1, duration: 0.6, ease: "power2.out" },
          "-=0.3"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="relative min-h-[100svh] flex flex-col items-start justify-end px-5 sm:px-10 lg:px-16 pt-28 sm:pt-32 pb-12 sm:pb-16 lg:pb-20 overflow-x-clip"
      id="hero"
      ref={heroRef}
    >
      {/* Background & Masked Emerald Poster */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 40% 70%, #0C4137 0%, #070A09 65%)",
          }}
        />

        <div
          className="absolute -right-[12%] sm:-right-[5%] top-[8%] sm:top-[10%] w-[85vw] sm:w-[65vw] lg:w-[55vw] max-w-[800px] h-[55vh] sm:h-[75vh] lg:h-[80vh] bg-cover bg-center opacity-20 filter blur-[1px] mix-blend-lighten pointer-events-none"
          style={{
            backgroundImage: "url('/brand/hero-poster.webp')",
            maskImage:
              "radial-gradient(ellipse 65% 65% at 50% 50%, black 20%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 65% 65% at 50% 50%, black 20%, transparent 75%)",
          }}
        />

        <HeroParticles />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070A09] via-[#070A09]/75 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[950px]">
        <div
          className="font-sans text-[11px] sm:text-xs uppercase tracking-widest text-[#06D6A0] mb-5 sm:mb-6 overflow-hidden flex items-center gap-2.5"
          ref={eyebrowRef}
          style={{ opacity: 0, transform: "translateY(15px)" }}
        >
          <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 bg-[#0C4137]/40 border border-[#06D6A0]/30 rounded-full backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-[#06D6A0] shadow-[0_0_8px_#06D6A0] animate-pulse shrink-0" />
            <span>{HERO_DATA.eyebrow}</span>
          </div>
        </div>

        <h1 className="font-serif text-[clamp(2.55rem,7vw,5.8rem)] font-light leading-[0.98] tracking-tight text-[#E6FBF6] mb-5 sm:mb-6">
          <span className="block overflow-hidden pb-1">
            <span
              ref={line1Ref}
              className="block transform translate-y-[110%]"
            >
              {HERO_DATA.line1}
            </span>
          </span>
          <span className="block overflow-hidden pb-1">
            <span
              ref={line2Ref}
              className="block transform translate-y-[110%]"
            >
              {HERO_DATA.line2Prefix}{" "}
              <em className="italic text-[#06D6A0] drop-shadow-[0_0_40px_rgba(6,214,160,0.35)]">
                {HERO_DATA.line2Accent}
              </em>
            </span>
          </span>
        </h1>

        <p className="text-sm sm:text-base lg:text-lg text-[#8AA49E] font-light max-w-2xl leading-relaxed overflow-hidden mb-8 sm:mb-10">
          <span ref={subRef} className="block whitespace-pre-line transform translate-y-[110%]">
            {HERO_DATA.supporting}
          </span>
        </p>

        <div
          className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 items-stretch sm:items-center w-full sm:w-auto"
          ref={actionsRef}
          style={{ opacity: 0, transform: "translateY(15px)" }}
        >
          <Link
            href="/contact"
            data-cursor="play"
            className="inline-flex items-center justify-center gap-2.5 font-sans text-xs font-semibold uppercase tracking-wider text-[#070A09] bg-[#06D6A0] hover:bg-[#09D5A0] px-7 py-4 rounded transition-all shadow-[0_0_20px_rgba(6,214,160,0.3)] hover:shadow-[0_0_35px_rgba(6,214,160,0.6)] hover:-translate-y-0.5 cursor-pointer"
          >
            <span>{HERO_DATA.primaryCta}</span>
          </Link>
          <a
            href="#services"
            className="inline-flex items-center justify-center gap-2 font-sans text-xs font-medium uppercase tracking-wider text-[#E6FBF6] bg-[#141E1B] hover:bg-[#1A2824] border border-[#E6FBF6]/10 hover:border-[#06D6A0]/40 px-7 py-4 rounded transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            {HERO_DATA.secondaryCta}
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="hidden md:flex absolute right-10 lg:right-16 bottom-16 flex-col items-center gap-3 z-10 pointer-events-none"
        ref={scrollRef}
        style={{ opacity: 0 }}
      >
        <span className="text-[0.65rem] uppercase tracking-widest text-[#8AA49E] [writing-mode:vertical-rl]">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-[#06D6A0] to-transparent" />
      </div>
    </section>
  );
}

function HeroParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 28 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -Math.random() * 0.35 - 0.1,
      a: Math.random() * 0.45 + 0.15,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6, 214, 160, ${p.a})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(render);
    };
    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-70 pointer-events-none"
      aria-hidden="true"
    />
  );
}
