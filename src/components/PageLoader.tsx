"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { MICROCOPY } from "@/data/zenerixData";

export default function PageLoader({ onComplete }: { onComplete: () => void }) {
  const loaderRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLImageElement>(null);
  const wordmarkRef = useRef<HTMLImageElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const loader = loaderRef.current;
    const mark = markRef.current;
    const wordmark = wordmarkRef.current;
    const tag = tagRef.current;

    if (!loader) {
      onComplete();
      return;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      loader.style.display = "none";
      onComplete();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(loader, {
          yPercent: -100,
          duration: 0.75,
          ease: "power4.inOut",
          delay: 0.15,
          onComplete: () => {
            loader.style.display = "none";
            onComplete();
          },
        });
      },
    });

    tl.fromTo(
      mark,
      { scale: 0.75, opacity: 0, y: 12 },
      { scale: 1, opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
    )
      .fromTo(
        wordmark,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
        "-=0.3"
      )
      .fromTo(
        tag,
        { opacity: 0 },
        { opacity: 1, duration: 0.4, ease: "power2.out" },
        "-=0.25"
      );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={loaderRef}
      style={{ backgroundColor: "var(--bg-loader)" }}
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center gap-7 select-none"
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <img
          ref={markRef}
          src="/brand/logo-mark.png"
          alt="Zenerix Mark"
          width={80}
          height={80}
          className="zenerix-brand-img w-16 sm:w-20 h-auto max-h-20 object-contain drop-shadow-[0_0_20px_rgba(6,214,160,0.4)]"
        />
        <img
          ref={wordmarkRef}
          src="/brand/logo-wordmark.png"
          alt="Zenerix"
          width={160}
          height={28}
          className="zenerix-brand-img h-6 sm:h-7 w-auto max-w-[160px] object-contain opacity-95"
        />
        <span
          ref={tagRef}
          className="font-sans text-[0.68rem] tracking-[0.25em] uppercase text-brand"
        >
          {MICROCOPY.loadingScreen}
        </span>
      </div>
      <div className="w-32 h-[2px] bg-ink/10 relative overflow-hidden rounded-full loader-line" />
    </div>
  );
}
