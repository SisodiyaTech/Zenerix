"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { HERO_DATA } from "@/data/zenerixData";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const line3Ref = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLSpanElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;
    video.volume = 0;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(actionsRef.current, { opacity: 1, y: 0 });
        gsap.set(
          [
            line1Ref.current,
            line2Ref.current,
            line3Ref.current,
            subRef.current,
          ],
          { y: 0 }
        );
        return;
      }

      const tl = gsap.timeline({ delay: 0.75 });

      tl.to([line1Ref.current, line2Ref.current, line3Ref.current], {
        y: 0,
        duration: 1.0,
        stagger: 0.1,
        ease: "power4.out",
      })
        .to(
          subRef.current,
          { y: 0, duration: 0.8, ease: "power3.out" },
          "-=0.6"
        )
        .to(
          actionsRef.current,
          { opacity: 1, y: 0, duration: 0.75, ease: "power3.out" },
          "-=0.45"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="relative min-h-[100svh] flex flex-col justify-end px-5 sm:px-8 md:px-12 lg:px-16 pt-28 pb-10 sm:pb-12 lg:pb-14 overflow-x-clip bg-[#070A09]"
      id="hero"
      ref={heroRef}
    >
      {/* Looping Muted Video Background + Black Readability Overlay (Theme-Invariant) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-[#070A09]">
        <video
          ref={videoRef}
          src="/16686715_3840_2160_50fps.mp4"
          poster="/brand/hero-poster.webp"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onVolumeChange={(e) => {
            const video = e.currentTarget;
            if (!video.muted || video.volume !== 0) {
              video.muted = true;
              video.volume = 0;
            }
          }}
          className="w-full h-full object-cover pointer-events-none select-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-black/30 pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Bottom-Split Hero Content (Identical Across Dark & Light Themes) */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
        {/* Bottom-Left — Uppercase Display Headline */}
        <div className="lg:col-span-7 min-w-0">
          <h1 className="font-display text-[clamp(2.1rem,4.9vw,4.75rem)] font-medium uppercase leading-[0.95] tracking-[-0.02em] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
            <span className="block overflow-hidden">
              <span
                ref={line1Ref}
                className="block whitespace-nowrap transform translate-y-[110%]"
              >
                {HERO_DATA.line1}
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                ref={line2Ref}
                className="block whitespace-nowrap transform translate-y-[110%]"
              >
                {HERO_DATA.line2}
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                ref={line3Ref}
                className="block whitespace-nowrap text-[#06D6A0] transform translate-y-[110%]"
              >
                {HERO_DATA.line3Accent}
              </span>
            </span>
          </h1>
        </div>

        {/* Bottom-Right — Supporting Copy & Dual CTAs */}
        <div className="lg:col-span-5 flex flex-col items-start gap-6 lg:pb-1">
          <p className="text-sm sm:text-base lg:text-[17px] text-white font-normal max-w-md leading-[1.5] overflow-hidden drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)]">
            <span
              ref={subRef}
              className="block whitespace-pre-line transform translate-y-[110%]"
            >
              {HERO_DATA.supporting}
            </span>
          </p>

          <div
            className="flex flex-col sm:flex-row flex-wrap gap-3 items-stretch sm:items-center w-full sm:w-auto"
            ref={actionsRef}
            style={{ opacity: 0, transform: "translateY(15px)" }}
          >
            <Link
              href="/contact"
              data-cursor="play"
              className="inline-flex items-center justify-center gap-2.5 font-sans text-xs font-semibold uppercase tracking-wider text-[#070A09] bg-[#1BC88C] hover:bg-[#06D6A0] px-6 py-3.5 rounded transition-all shadow-[0_10px_28px_rgba(0,0,0,0.28)] hover:-translate-y-0.5 cursor-pointer"
            >
              <span>{HERO_DATA.primaryCta}</span>
            </Link>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-[#222222] bg-white hover:bg-white/90 px-6 py-3.5 rounded transition-all shadow-[0_10px_28px_rgba(0,0,0,0.24)] hover:-translate-y-0.5 cursor-pointer"
            >
              {HERO_DATA.secondaryCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
