"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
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
      className="border-t border-[#E6FBF6]/10 relative"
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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#06D6A0]/10 border border-[#06D6A0]/20 text-[0.65rem] uppercase tracking-widest text-[#06D6A0] mb-2.5">
                <Sparkles size={11} />
                <span>{SERVICES_HEADER.badge}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3.1rem] xl:text-[3.5rem] font-light leading-[1.06] tracking-tight text-[#E6FBF6]">
                {SERVICES_HEADER.titlePrefix}{" "}
                <em className="italic text-[#06D6A0]">
                  {SERVICES_HEADER.titleAccent}
                </em>
              </h2>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-3 max-w-md">
              <p className="text-xs sm:text-sm text-[#8AA49E] leading-relaxed lg:text-right">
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
                            ? "bg-[#06D6A0] text-[#070A09] border-[#06D6A0] font-semibold"
                            : "bg-[#0E1513] text-[#8AA49E] border-[#E6FBF6]/10 hover:border-[#06D6A0]/40 hover:text-[#E6FBF6]"
                        }`}
                      >
                        {srv.number}
                      </button>
                    );
                  })}
                </div>

                <div className="hidden md:flex items-center gap-2.5">
                  <div className="w-24 h-[2px] bg-[#E6FBF6]/10 rounded-full overflow-hidden">
                    <div
                      ref={progressFillRef}
                      className="h-full w-full bg-[#06D6A0] origin-left scale-x-[0.05]"
                    />
                  </div>
                  <span className="font-mono text-[11px] text-[#06D6A0] tracking-wider">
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
                  className="service-card-item snap-start group relative w-[84vw] sm:w-[390px] md:w-[430px] lg:w-[470px] xl:w-[500px] shrink-0 rounded-2xl border border-[#E6FBF6]/10 bg-[#0E1513]/90 backdrop-blur-md p-5 sm:p-6 flex flex-col justify-between overflow-hidden transition-all duration-500 hover:border-[#06D6A0]/50 hover:bg-[#141E1B]/95 shadow-[0_16px_40px_rgba(4,6,5,0.5)]"
                >
                  {/* Top accent hairline */}
                  <div
                    className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#06D6A0]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    aria-hidden="true"
                  />

                  {/* Subtle corner radial hover highlight */}
                  <div
                    className="pointer-events-none absolute -top-24 -right-24 w-48 h-48 rounded-full bg-[#06D6A0]/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    aria-hidden="true"
                  />

                  {/* Parallax watermark numeral */}
                  <span
                    className="service-card-watermark pointer-events-none select-none absolute -top-3 right-5 font-serif text-[5.5rem] lg:text-[6.5rem] font-light leading-none text-[#06D6A0]/[0.06] group-hover:text-[#06D6A0]/[0.12] transition-colors duration-500"
                    aria-hidden="true"
                  >
                    {service.number}
                  </span>

                  {/* Card Header */}
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-[#E6FBF6]/10 bg-[#070A09]/70">
                        <Icon size={13} className="text-[#06D6A0]" />
                        <span className="font-mono text-[11px] tracking-[0.18em] text-[#06D6A0]">
                          {service.number}
                        </span>
                      </div>

                      <Link
                        href={`/services/${service.slug}`}
                        aria-label={`View ${service.title} details`}
                        className="w-9 h-9 rounded-full border border-[#E6FBF6]/15 bg-[#070A09]/60 flex items-center justify-center text-[#8AA49E] group-hover:bg-[#06D6A0] group-hover:text-[#070A09] group-hover:border-[#06D6A0] transition-all duration-300"
                      >
                        <ArrowUpRight size={15} />
                      </Link>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-[1.85rem] lg:text-[2rem] font-light leading-[1.12] text-[#E6FBF6] group-hover:text-[#06D6A0] transition-colors duration-300 mb-2">
                      {service.title}
                    </h3>

                    <p className="text-xs sm:text-[13.5px] text-[#8AA49E] leading-relaxed mb-4">
                      {service.description}
                    </p>
                  </div>

                  {/* Card Deliverables & Footer Link */}
                  <div className="relative z-10 mt-auto">
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {service.items.map((item) => (
                        <span
                          key={item}
                          className="text-[11px] sm:text-xs text-[#E6FBF6]/90 bg-[#141E1B] border border-[#E6FBF6]/10 group-hover:border-[#06D6A0]/25 px-2.5 py-1 rounded-md transition-colors"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3.5 border-t border-[#E6FBF6]/10 flex items-center justify-between gap-2">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#06D6A0] hover:text-white transition-colors"
                      >
                        <span>Explore {service.title}</span>
                        <ArrowRight
                          size={13}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </Link>
                      <span className="font-mono text-[10px] text-[#4D645E] shrink-0">
                        {service.items.length} capabilities
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Closing CTA Card at End of Horizontal Scroll */}
            <article className="snap-start relative w-[84vw] sm:w-[370px] md:w-[390px] lg:w-[420px] shrink-0 rounded-2xl border border-[#06D6A0]/35 bg-gradient-to-br from-[#0C4137]/45 via-[#0E1513] to-[#070A09] p-5 sm:p-6 lg:p-7 flex flex-col justify-between overflow-hidden">
              <div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#06D6A0] mb-3">
                  {CTA_SECTION.badge}
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl lg:text-[2.1rem] font-light leading-[1.1] text-[#E6FBF6] mb-3">
                  {CTA_SECTION.titleLine1}{" "}
                  <em className="italic text-[#06D6A0]">
                    {CTA_SECTION.titleAccent}
                  </em>
                </h3>
                <p className="text-xs sm:text-sm text-[#8AA49E] leading-relaxed">
                  {CTA_SECTION.description}
                </p>
              </div>

              <div className="pt-5 border-t border-[#E6FBF6]/10 flex flex-col gap-2.5 mt-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-[#070A09] bg-[#06D6A0] hover:bg-[#09D5A0] px-5 py-3 rounded-full transition-all shadow-[0_0_24px_rgba(6,214,160,0.25)]"
                >
                  <span>{CTA_SECTION.primaryCta}</span>
                  <ArrowRight size={14} />
                </Link>
                <Link
                  href="/services/technology-solutions"
                  className="inline-flex items-center justify-center gap-2 font-sans text-xs uppercase tracking-wider text-[#E6FBF6] border border-[#E6FBF6]/20 hover:border-[#06D6A0] hover:text-[#06D6A0] px-5 py-3 rounded-full transition-colors"
                >
                  <span>{SERVICES_HEADER.cta}</span>
                </Link>
              </div>
            </article>
          </div>
        </div>

        {/* Swipe hint when non-pinned (mobile / short viewport) */}
        <div className="[@media(min-width:768px)_and_(min-height:560px)]:hidden w-full px-5 sm:px-8 mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#8AA49E]">
          <span>Swipe cards</span>
          <span className="text-[#06D6A0] font-mono">
            01 — 0{SERVICES.length}
          </span>
        </div>
      </div>
    </section>
  );
}
