"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dot = dotRef.current;
    const ringEl = ringRef.current;
    if (!dot || !ringEl) return;

    let isVisible = true;

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      gsap.set(dot, { x: e.clientX, y: e.clientY });
    };

    const loop = () => {
      if (isVisible) {
        ring.current.x += (pos.current.x - ring.current.x) * 0.15;
        ring.current.y += (pos.current.y - ring.current.y) * 0.15;
        gsap.set(ringEl, { x: ring.current.x, y: ring.current.y });
      }
      rafId.current = requestAnimationFrame(loop);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-cursor="play"]')) {
        ringEl.classList.add("play-state");
        gsap.to(dot, { scale: 0, duration: 0.2 });
      } else if (target.closest("a, button, [role='button']")) {
        gsap.to(ringEl, { scale: 1.4, opacity: 0.65, duration: 0.25 });
      }
    };

    const onOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-cursor="play"]')) {
        ringEl.classList.remove("play-state");
        gsap.to(dot, { scale: 1, duration: 0.2 });
      } else if (target.closest("a, button, [role='button']")) {
        gsap.to(ringEl, { scale: 1, opacity: 1, duration: 0.25 });
      }
    };

    const onVisibility = () => {
      isVisible = !document.hidden;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseout", onOut, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    rafId.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("visibilitychange", onVisibility);
      if (rafId.current !== null) cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <div id="cursor" className="hidden md:block" aria-hidden="true">
      <div id="cursor-dot" ref={dotRef} />
      <div id="cursor-ring" ref={ringRef} />
    </div>
  );
}
