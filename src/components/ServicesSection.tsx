"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Bot,
  Clapperboard,
  Code2,
  Megaphone,
  Palette,
  Sparkles,
} from "lucide-react";
import { CTA_SECTION, SERVICES, SERVICES_HEADER } from "@/data/zenerixData";
import { useLenisScroll } from "@/components/ClientShell";

gsap.registerPlugin(ScrollTrigger);

const SERVICE_ICONS: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  "technology-solutions": Code2,
  "video-production-editing": Clapperboard,
  "digital-marketing": Megaphone,
  "creative-branding": Palette,
  "ai-automation": Bot,
};

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const horizontalTriggerRef = useRef<ScrollTrigger | null>(null);
  const lastActiveRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollTo } = useLenisScroll();

  const getScrollMetrics = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return { distance: 0, padLeft: 0 };
    const trackStyles = window.getComputedStyle(track);
    const padLeft = parseFloat(trackStyles.paddingLeft) || 0;
    const distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
    return { distance, padLeft };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const pinEl = pinRef.current;
    const track = trackRef.current;
    const viewport = viewportRef.current;
    const header = headerRef.current;

    if (!section || !pinEl || !track || !viewport) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)",
      () => {
        if (header) {
          gsap.fromTo(
            header,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: pinEl,
                start: "top 88%",
                once: true,
              },
            }
          );
        }

        const scrollTween = gsap.to(track, {
          x: () => -getScrollMetrics().distance,
          ease: "none",
          scrollTrigger: {
            trigger: pinEl,
            start: "top top",
            end: () => `+=${Math.max(getScrollMetrics().distance, 480)}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const progress = self.progress;
              if (progressFillRef.current) {
                progressFillRef.current.style.transform = `scaleX(${Math.max(
                  0.05,
                  progress
                )})`;
              }

              // Track whichever service card is closest to left-center focus
              const { distance, padLeft } = getScrollMetrics();
              const currentTranslateX = progress * distance;
              let closestIdx = 0;
              let minDiff = Infinity;

              for (let i = 0; i < SERVICES.length; i++) {
                const cardEl = track.children[i] as HTMLElement | undefined;
                if (!cardEl) continue;
                const cardVisualLeft = cardEl.offsetLeft - currentTranslateX;
                const diff = Math.abs(cardVisualLeft - padLeft);
                if (diff < minDiff) {
                  minDiff = diff;
                  closestIdx = i;
                }
              }

              if (closestIdx !== lastActiveRef.current) {
                lastActiveRef.current = closestIdx;
                setActiveIndex(closestIdx);
              }
            },
          },
        });

        horizontalTriggerRef.current = scrollTween.scrollTrigger ?? null;

        // Subtle horizontal parallax drift on card watermark numerals
        gsap.utils
          .toArray<HTMLElement>(".service-card-watermark", track)
          .forEach((watermark) => {
            const cardEl = watermark.closest<HTMLElement>(".service-card-item");
            if (!cardEl) return;
            gsap.fromTo(
              watermark,
              { x: 22 },
              {
                x: -22,
                ease: "none",
                scrollTrigger: {
                  trigger: cardEl,
                  containerAnimation: scrollTween,
                  start: "left right",
                  end: "right left",
                  scrub: true,
                },
              }
            );
          });

        return () => {
          horizontalTriggerRef.current = null;
        };
      }
    );

    mm.add(
      "(max-width: 767px), (max-height: 559px), (prefers-reduced-motion: reduce)",
      () => {
        gsap.set(track, { clearProps: "transform" });
        if (header) {
          gsap.set(header, { opacity: 1, y: 0 });
        }
        horizontalTriggerRef.current = null;
      }
    );

    // Keep horizontal travel exact across viewport/content width changes
    let rafId = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    });
    ro.observe(track);
    ro.observe(viewport);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      mm.revert();
    };
  }, [getScrollMetrics]);

  const scrollToCard = (index: number) => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;

    const cardEl = track.children[index] as HTMLElement | undefined;
    if (!cardEl) return;

    const st = horizontalTriggerRef.current;
    if (st) {
      const { distance, padLeft } = getScrollMetrics();
      if (distance <= 0) return;
      const cardOffset = Math.max(0, cardEl.offsetLeft - padLeft);
      const progress = Math.min(1, Math.max(0, cardOffset / distance));
      const targetY = st.start + progress * (st.end - st.start);
      scrollTo(targetY, { duration: 1.0 });
      return;
    }

    cardEl.scrollIntoView({
      behavior: "smooth",
      inline: "start",
      block: "nearest",
    });
    setActiveIndex(index);
  };

  return (
    <section
      className="border-t border-ink/10 relative"
      id="services"
      ref={sectionRef}
    >
      {/* Subtle ambient background glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[380px] rounded-full opacity-20 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(6,214,160,0.22) 0%, rgba(12,65,55,0.08) 55%, transparent 80%)",
        }}
        aria-hidden="true"
      />

      <div
        ref={pinRef}
        className="relative w-full md:min-h-[100svh] flex flex-col justify-center pt-16 pb-6 sm:pt-16 sm:pb-8 lg:pt-16 lg:pb-8 overflow-x-hidden"
      >
        {/* Header + Interactive Progress HUD */}
        <div
          ref={headerRef}
          className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 mb-4 sm:mb-5 lg:mb-6 shrink-0"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 pb-1.5 border-b border-brand/50 text-[0.65rem] uppercase tracking-widest text-brand mb-2.5">
                <Sparkles size={11} />
                <span>{SERVICES_HEADER.badge}</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] xl:text-[3.5rem] font-semibold leading-[1.06] tracking-tight text-ink">
                {SERVICES_HEADER.titlePrefix}{" "}
                <em className="italic text-brand">
                  {SERVICES_HEADER.titleAccent}
                </em>
              </h2>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-3 max-w-md">
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed lg:text-right">
                {SERVICES_HEADER.description}
              </p>

              {/* Progress Rail + Index Switcher */}
              <div className="w-full flex flex-wrap items-center justify-between lg:justify-end gap-3">
                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label="Service disciplines"
                >
                  {SERVICES.map((srv, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Jump to ${srv.title}`}
                        onClick={() => scrollToCard(idx)}
                        className={`px-2.5 py-1 rounded-full font-mono text-[11px] tracking-wider border transition-all duration-300 cursor-pointer ${
                          isActive
                            ? "bg-brand text-brand-ink border-brand [.light_&]:bg-[#1BC88C] [.light_&]:text-[#222222] [.light_&]:border-[#1BC88C] font-semibold"
                            : "bg-surface text-ink-muted border-ink/10 hover:border-brand/40 hover:text-ink"
                        }`}
                      >
                        {srv.number}
                      </button>
                    );
                  })}
                </div>

                <div className="hidden md:flex items-center gap-2.5">
                  <div className="w-24 h-[2px] bg-ink/10 rounded-full overflow-hidden">
                    <div
                      ref={progressFillRef}
                      className="h-full w-full bg-brand origin-left scale-x-[0.05]"
                    />
                  </div>
                  <span className="font-mono text-[11px] text-brand tracking-wider">
                    0{activeIndex + 1} / 0{SERVICES.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Viewport Horizontal Track Container */}
        <div
          ref={viewportRef}
          className="w-full overflow-x-auto [@media(min-width:768px)_and_(min-height:560px)]:overflow-hidden snap-x snap-mandatory [@media(min-width:768px)_and_(min-height:560px)]:snap-none no-scrollbar"
        >
          <div
            ref={trackRef}
            className="services-track-pad flex items-stretch gap-4 sm:gap-5 lg:gap-6 w-max will-change-transform pb-2 md:pb-1"
          >
            {SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.slug] ?? Sparkles;
              return (
                <article
                  key={service.id}
                  data-cursor="play"
                  className="service-card-item theme-card-elevated snap-start group relative w-[84vw] sm:w-[390px] md:w-[430px] lg:w-[470px] xl:w-[500px] shrink-0 rounded-2xl border border-ink/12 bg-surface/95 backdrop-blur-md p-5 sm:p-6 flex flex-col justify-between overflow-hidden transition-all duration-500 hover:border-brand/50 hover:bg-surface-alt/95 [.light_&]:hover:bg-surface [box-shadow:var(--card-shadow)]"
                >
                  {/* Top accent hairline */}
                  <div
                    className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-brand/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    aria-hidden="true"
                  />

                  {/* Subtle corner radial hover highlight */}
                  <div
                    className="pointer-events-none absolute -top-24 -right-24 w-48 h-48 rounded-full bg-brand/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    aria-hidden="true"
                  />

                  {/* Parallax watermark numeral */}
                  <span
                    className="service-card-watermark pointer-events-none select-none absolute -top-3 right-5 font-display text-[5.5rem] lg:text-[6.5rem] font-semibold leading-none text-brand/[0.08] [.light_&]:text-brand/[0.14] group-hover:text-brand/[0.18] transition-colors duration-500"
                    aria-hidden="true"
                  >
                    {service.number}
                  </span>

                  {/* Card Header */}
                  <div className="relative z-10">
                    <div className="mb-4">
                      <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-ink/10 bg-canvas/70 [.light_&]:bg-[#D1F3DD]/75 [.light_&]:border-[#1BC88C]/35">
                        <Icon size={13} className="text-brand" />
                        <span className="font-mono text-[11px] tracking-[0.18em] text-brand">
                          {service.number}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-display text-2xl sm:text-[1.85rem] lg:text-[2rem] font-semibold leading-[1.12] text-ink group-hover:text-brand transition-colors duration-300 mb-2">
                      {service.title}
                    </h3>

                    <p className="text-xs sm:text-[13.5px] text-ink-muted leading-relaxed mb-4">
                      {service.description}
                    </p>
                  </div>

                  {/* Card Deliverables & Footer Link */}
                  <div className="relative z-10 mt-auto">
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {service.items.map((item) => (
                        <span
                          key={item}
                          className="text-[11px] sm:text-xs text-ink/90 [.light_&]:text-ink bg-surface-alt border border-ink/10 group-hover:border-brand/25 px-2.5 py-1 rounded-md transition-colors"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3.5 border-t border-ink/10 flex items-center justify-between gap-2">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-brand hover:text-ink-strong transition-colors"
                      >
                        <span>Explore {service.title}</span>
                        <ArrowRight
                          size={13}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </Link>
                      <span className="font-mono text-[10px] text-ink-subtle shrink-0">
                        {service.items.length} capabilities
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Closing CTA Card at End of Horizontal Scroll */}
            <article className="theme-card-cta theme-card-elevated snap-start relative w-[84vw] sm:w-[370px] md:w-[390px] lg:w-[420px] shrink-0 rounded-2xl border border-brand/35 p-5 sm:p-6 lg:p-7 flex flex-col justify-between overflow-hidden [box-shadow:var(--card-shadow)]">
              <div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-brand mb-3">
                  {CTA_SECTION.badge}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-semibold leading-[1.1] text-ink mb-3">
                  {CTA_SECTION.titleLine1}{" "}
                  <em className="italic text-brand">
                    {CTA_SECTION.titleAccent}
                  </em>
                </h3>
                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                  {CTA_SECTION.description}
                </p>
              </div>

              <div className="pt-5 border-t border-ink/10 flex flex-col gap-2.5 mt-4">
                <Link
                  href="/contact"
                  className="theme-cta-btn inline-flex items-center justify-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-brand-ink bg-brand hover:bg-brand-hover px-5 py-3 rounded-full transition-all [box-shadow:var(--cta-shadow)]"
                >
                  <span>{CTA_SECTION.primaryCta}</span>
                  <ArrowRight size={14} />
                </Link>
                <Link
                  href="/services/technology-solutions"
                  className="inline-flex items-center justify-center gap-2 font-sans text-xs uppercase tracking-wider text-ink border border-ink/20 hover:border-brand hover:text-brand px-5 py-3 rounded-full transition-colors"
                >
                  <span>{SERVICES_HEADER.cta}</span>
                </Link>
              </div>
            </article>
          </div>
        </div>

        {/* Swipe hint when non-pinned (mobile / short viewport) */}
        <div className="[@media(min-width:768px)_and_(min-height:560px)]:hidden w-full px-5 sm:px-8 mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-ink-muted">
          <span>Swipe cards</span>
          <span className="text-brand font-mono">
            01 — 0{SERVICES.length}
          </span>
        </div>
      </div>
    </section>
  );
}
