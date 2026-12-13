"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { HERO_DATA } from "@/data/zenerixData";

const Zenerix3DLogo = dynamic(() => import("@/components/Zenerix3DLogo"), {
  ssr: false,
});

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLSpanElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ px: 0, py: 0 });
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(
          [
            eyebrowRef.current,
            actionsRef.current,
            logoWrapRef.current,
            scrollRef.current,
          ],
          { opacity: 1, y: 0, scale: 1 }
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
          logoWrapRef.current,
          { opacity: 1, scale: 1, duration: 1.0, ease: "power3.out" },
          "-=0.85"
        )
        .to(
          subRef.current,
          { y: 0, duration: 0.8, ease: "power3.out" },
          "-=0.7"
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

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect || !rect.width || !rect.height) return;
    pointerRef.current = {
      px: (e.clientX - rect.left) / rect.width - 0.5,
      py: (e.clientY - rect.top) / rect.height - 0.5,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { px: 0, py: 0 };
  };

  return (
    <section
      className="relative min-h-[100svh] flex flex-col justify-center px-4 sm:px-8 md:px-10 lg:px-16 pt-24 sm:pt-28 pb-12 sm:pb-16 lg:pb-20 overflow-x-clip"
      id="hero"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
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
          className="absolute -right-[12%] sm:-right-[5%] top-[8%] sm:top-[10%] w-[85vw] sm:w-[65vw] lg:w-[55vw] max-w-[800px] h-[55vh] sm:h-[75vh] lg:h-[80vh] bg-cover bg-center opacity-15 filter blur-[1px] mix-blend-lighten pointer-events-none"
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

      {/* Responsive Two-Column Hero Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 lg:gap-10 xl:gap-12 items-center">
        {/* Left Column — Copy & CTAs */}
        <div className="md:col-span-7 min-w-0">
          <div
            className="font-sans text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-widest text-[#06D6A0] mb-4 sm:mb-6 overflow-hidden flex items-center gap-2.5"
            ref={eyebrowRef}
            style={{ opacity: 0, transform: "translateY(15px)" }}
          >
            <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 bg-[#0C4137]/40 border border-[#06D6A0]/30 rounded-full backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-[#06D6A0] shadow-[0_0_8px_#06D6A0] animate-pulse shrink-0" />
              <span>{HERO_DATA.eyebrow}</span>
            </div>
          </div>

          <h1 className="font-serif text-[clamp(2.15rem,5.1vw,5.25rem)] font-light leading-[0.98] tracking-tight text-[#E6FBF6] mb-4 sm:mb-6">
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

          <p className="text-sm sm:text-base lg:text-[17px] text-[#8AA49E] font-light max-w-xl xl:max-w-2xl leading-relaxed overflow-hidden mb-7 sm:mb-9">
            <span
              ref={subRef}
              className="block whitespace-pre-line transform translate-y-[110%]"
            >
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
              className="inline-flex items-center justify-center gap-2.5 font-sans text-xs font-semibold uppercase tracking-wider text-[#070A09] bg-[#06D6A0] hover:bg-[#09D5A0] px-6 sm:px-7 py-3.5 sm:py-4 rounded transition-all shadow-[0_0_20px_rgba(6,214,160,0.3)] hover:shadow-[0_0_35px_rgba(6,214,160,0.6)] hover:-translate-y-0.5 cursor-pointer"
            >
              <span>{HERO_DATA.primaryCta}</span>
            </Link>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 font-sans text-xs font-medium uppercase tracking-wider text-[#E6FBF6] bg-[#141E1B] hover:bg-[#1A2824] border border-[#E6FBF6]/10 hover:border-[#06D6A0]/40 px-6 sm:px-7 py-3.5 sm:py-4 rounded transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              {HERO_DATA.secondaryCta}
            </a>
          </div>
        </div>

        {/* Right Column — Interactive 3D Zenerix Logo */}
        <div
          ref={logoWrapRef}
          style={{ opacity: 0, transform: "scale(0.94)" }}
          className="md:col-span-5 flex items-center justify-center w-full"
        >
          <div className="relative w-full max-w-[320px] sm:max-w-[390px] md:max-w-none h-[220px] sm:h-[280px] md:h-[340px] lg:h-[430px] xl:h-[500px] 2xl:h-[540px] max-h-[60svh]">
            <div
              className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(6,214,160,0.16),transparent_68%)] blur-xl pointer-events-none"
              aria-hidden="true"
            />
            <Zenerix3DLogo pointerRef={pointerRef} />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="hidden lg:flex [@media(max-height:660px)]:hidden absolute left-1/2 -translate-x-1/2 bottom-5 flex-col items-center gap-2.5 z-10 pointer-events-none"
        ref={scrollRef}
        style={{ opacity: 0 }}
      >
        <span className="text-[0.65rem] uppercase tracking-widest text-[#8AA49E] [writing-mode:vertical-rl]">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-[#06D6A0] to-transparent" />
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
    let inView = true;
    const resize = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    };
    resize();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(resize);
      ro.observe(canvas);
    } else {
      window.addEventListener("resize", resize);
    }

    const particles = Array.from({ length: 28 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -Math.random() * 0.35 - 0.1,
      a: Math.random() * 0.45 + 0.15,
    }));

    const render = () => {
      if (!inView || document.hidden) {
        animId = 0;
        return;
      }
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

    const syncLoop = () => {
      if (inView && !document.hidden && !animId) {
        animId = requestAnimationFrame(render);
      }
    };

    document.addEventListener("visibilitychange", syncLoop);
    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          inView = Boolean(entries[0]?.isIntersecting);
          syncLoop();
        },
        { threshold: 0.02 }
      );
      io.observe(canvas);
    }

    animId = requestAnimationFrame(render);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      ro?.disconnect();
      io?.disconnect();
      document.removeEventListener("visibilitychange", syncLoop);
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
