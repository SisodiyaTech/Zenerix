"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { CTA_SECTION } from "@/data/zenerixData";
import { SITE_CONFIG } from "@/lib/siteConfig";

gsap.registerPlugin(ScrollTrigger);

interface CardGlowOverlayProps {
  hairlineRef: (el: HTMLDivElement | null) => void;
  glareRef: (el: HTMLDivElement | null) => void;
  variant?: "whatsapp" | "emerald";
}

function CardGlowOverlay({
  hairlineRef,
  glareRef,
  variant = "emerald",
}: CardGlowOverlayProps) {
  const hairlineGradient =
    variant === "whatsapp"
      ? "via-[#25D366]/80"
      : "via-brand/80";
  const glareGradient =
    variant === "whatsapp"
      ? "bg-[radial-gradient(circle,rgba(37,211,102,0.16)_0%,rgba(37,211,102,0.05)_45%,transparent_72%)]"
      : "bg-[radial-gradient(circle,rgba(6,214,160,0.16)_0%,rgba(6,214,160,0.05)_45%,transparent_72%)]";

  return (
    <div
      className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <div
        ref={hairlineRef}
        style={{ opacity: 0, transform: "scaleX(0.4)" }}
        className={`absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent ${hairlineGradient} to-transparent origin-center`}
      />
      <div
        ref={glareRef}
        style={{ opacity: 0 }}
        className={`w-64 h-64 -ml-32 -mt-32 rounded-full ${glareGradient} blur-md`}
      />
    </div>
  );
}

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const glareRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hairlineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const iconRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const arrowRefs = useRef<(SVGSVGElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter((el): el is HTMLElement =>
        Boolean(el)
      );

      if (prefersReduced) {
        gsap.set(ctaRef.current, { y: 0, opacity: 1 });
        gsap.set(cards, { y: 0, opacity: 1 });
        return;
      }

      gsap.fromTo(
        ctaRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 86%",
            once: true,
          },
        }
      );

      if (cards.length > 0 && cardsRef.current) {
        gsap.set(cards, {
          transformPerspective: 1000,
          transformStyle: "preserve-3d",
        });

        gsap.fromTo(
          cards,
          { y: 42, opacity: 0, rotateX: 8, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            scale: 1,
            duration: 0.85,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );

        const icons = iconRefs.current.filter((el): el is HTMLSpanElement =>
          Boolean(el)
        );
        if (icons.length > 0) {
          gsap.fromTo(
            icons,
            { scale: 0.75 },
            {
              scale: 1,
              duration: 0.65,
              stagger: 0.14,
              delay: 0.15,
              ease: "back.out(1.7)",
              scrollTrigger: {
                trigger: cardsRef.current,
                start: "top 88%",
                once: true,
              },
            }
          );
        }
      }

      const allowHoverFx = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
      ).matches;

      if (!allowHoverFx) return;

      cards.forEach((card, i) => {
        const glare = glareRefs.current[i];
        const hairline = hairlineRefs.current[i];
        const icon = iconRefs.current[i];
        const arrow = arrowRefs.current[i];

        const rotXTo = gsap.quickTo(card, "rotateX", {
          duration: 0.45,
          ease: "power3.out",
        });
        const rotYTo = gsap.quickTo(card, "rotateY", {
          duration: 0.45,
          ease: "power3.out",
        });
        const yTo = gsap.quickTo(card, "y", {
          duration: 0.4,
          ease: "power3.out",
        });
        const scaleTo = gsap.quickTo(card, "scale", {
          duration: 0.4,
          ease: "power3.out",
        });

        const glareXTo = glare
          ? gsap.quickTo(glare, "x", { duration: 0.3, ease: "power2.out" })
          : null;
        const glareYTo = glare
          ? gsap.quickTo(glare, "y", { duration: 0.3, ease: "power2.out" })
          : null;
        const glareOpacityTo = glare
          ? gsap.quickTo(glare, "opacity", {
              duration: 0.35,
              ease: "power2.out",
            })
          : null;

        const iconXTo = icon
          ? gsap.quickTo(icon, "x", { duration: 0.35, ease: "power2.out" })
          : null;
        const iconYTo = icon
          ? gsap.quickTo(icon, "y", { duration: 0.35, ease: "power2.out" })
          : null;

        const onPointerEnter = (e: PointerEvent) => {
          if (e.pointerType === "touch") return;
          yTo(-6);
          scaleTo(1.018);

          if (hairline) {
            gsap.to(hairline, {
              opacity: 1,
              scaleX: 1,
              duration: 0.45,
              ease: "power3.out",
              overwrite: "auto",
            });
          }

          if (icon) {
            gsap.to(icon, {
              scale: 1.12,
              rotate: -6,
              duration: 0.4,
              ease: "back.out(2)",
              overwrite: "auto",
            });
          }

          if (arrow) {
            gsap.to(arrow, {
              x: 3,
              y: -3,
              duration: 0.35,
              ease: "power2.out",
              overwrite: "auto",
            });
          }
        };

        const onPointerMove = (e: PointerEvent) => {
          if (e.pointerType === "touch") return;
          const rect = card.getBoundingClientRect();
          if (!rect.width || !rect.height) return;

          const relX = e.clientX - rect.left;
          const relY = e.clientY - rect.top;
          const nx = relX / rect.width - 0.5;
          const ny = relY / rect.height - 0.5;

          rotXTo(-ny * 10);
          rotYTo(nx * 12);

          if (glareXTo && glareYTo && glareOpacityTo) {
            glareXTo(relX);
            glareYTo(relY);
            glareOpacityTo(1);
          }

          if (iconXTo && iconYTo) {
            iconXTo(nx * 8);
            iconYTo(ny * 6);
          }
        };

        const onPointerLeave = () => {
          rotXTo(0);
          rotYTo(0);
          yTo(0);
          scaleTo(1);

          if (glareOpacityTo) glareOpacityTo(0);

          if (hairline) {
            gsap.to(hairline, {
              opacity: 0,
              scaleX: 0.4,
              duration: 0.35,
              ease: "power2.out",
              overwrite: "auto",
            });
          }

          if (icon) {
            gsap.to(icon, {
              scale: 1,
              rotate: 0,
              x: 0,
              y: 0,
              duration: 0.45,
              ease: "power3.out",
              overwrite: "auto",
            });
          }

          if (arrow) {
            gsap.to(arrow, {
              x: 0,
              y: 0,
              duration: 0.35,
              ease: "power2.out",
              overwrite: "auto",
            });
          }
        };

        card.addEventListener("pointerenter", onPointerEnter);
        card.addEventListener("pointermove", onPointerMove);
        card.addEventListener("pointerleave", onPointerLeave);

        cleanups.push(() => {
          card.removeEventListener("pointerenter", onPointerEnter);
          card.removeEventListener("pointermove", onPointerMove);
          card.removeEventListener("pointerleave", onPointerLeave);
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
      className="py-14 sm:py-16 md:py-24 border-t border-ink/10 relative"
      id="contact"
      ref={sectionRef}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
        {/* Radial-Glow Showcase CTA Banner */}
        <div
          className="theme-banner-cta text-center py-12 sm:py-20 px-5 sm:px-12 relative overflow-hidden border border-brand/25 rounded-2xl mb-10 sm:mb-16 [box-shadow:var(--card-shadow)]"
          ref={ctaRef}
          style={{ opacity: 0 }}
        >
          <div
            className="opacity-0 [.light_&]:opacity-100 pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-brand/50 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(6,214,160,0.12)_0%,transparent_70%)] pointer-events-none" />

          <div className="relative z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand/10 [.light_&]:bg-[#D1F3DD]/80 border border-brand/25 [.light_&]:border-[#1BC88C]/45 [.light_&]:shadow-[0_2px_10px_rgba(26,26,26,0.06)] text-[0.7rem] uppercase tracking-widest text-brand mb-5">
            <Sparkles size={12} />
            <span>{CTA_SECTION.badge}</span>
          </div>

          <h2 className="relative z-10 font-serif text-[clamp(2.2rem,5.5vw,4.5rem)] font-light tracking-tight leading-[1.08] text-ink mb-4">
            {CTA_SECTION.titleLine1}
            <br />
            <em className="italic text-brand">{CTA_SECTION.titleAccent}</em>
          </h2>

          <p className="relative z-10 text-sm sm:text-base text-ink-muted max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-10">
            {CTA_SECTION.description}
          </p>

          <div className="relative z-10 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center items-stretch sm:items-center max-w-md sm:max-w-none mx-auto">
            <Link
              href="/contact"
              className="theme-cta-btn inline-flex items-center justify-center gap-2.5 font-sans text-xs font-semibold uppercase tracking-wider text-brand-ink bg-brand hover:bg-brand-hover px-7 py-3.5 rounded transition-all duration-300 hover:-translate-y-0.5 [box-shadow:var(--cta-shadow)]"
            >
              <span>{CTA_SECTION.primaryCta}</span>
            </Link>

            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center justify-center gap-2.5 font-sans text-xs font-medium tracking-wide text-ink bg-surface-alt [.light_&]:bg-surface hover:bg-surface-hover hover:text-brand border border-ink/15 hover:border-brand/40 [.light_&]:shadow-[0_2px_10px_rgba(15,15,15,0.08)] px-7 py-3.5 rounded transition-all duration-300 hover:-translate-y-0.5"
            >
              <Mail size={16} />
              <span>{CTA_SECTION.secondaryCta}</span>
            </a>
          </div>
        </div>

        {/* 3-Column Direct Connect Card Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 [perspective:1100px]"
          ref={cardsRef}
        >
          <a
            href={SITE_CONFIG.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            ref={(el) => {
              cardRefs.current[0] = el;
            }}
            style={{ opacity: 0, transformStyle: "preserve-3d" }}
            className="theme-card-elevated group relative bg-surface border border-ink/10 hover:border-[#25D366]/45 rounded-xl p-6 sm:p-7 flex flex-col transition-[border-color,box-shadow] duration-300 [box-shadow:var(--card-shadow)] hover:shadow-[0_24px_48px_-16px_rgba(37,211,102,0.18)] will-change-transform"
          >
            <CardGlowOverlay
              variant="whatsapp"
              hairlineRef={(el) => {
                hairlineRefs.current[0] = el;
              }}
              glareRef={(el) => {
                glareRefs.current[0] = el;
              }}
            />

            <div
              className="relative z-10 flex justify-between items-center mb-6"
              style={{ transform: "translateZ(20px)" }}
            >
              <span
                ref={(el) => {
                  iconRefs.current[0] = el;
                }}
                className="w-11 h-11 rounded-lg flex items-center justify-center bg-[#25D366]/10 text-[#199D4B] dark:text-[#25D366] [.light_&]:text-[#15803D] border border-[#25D366]/25 transition-colors duration-300 group-hover:bg-[#25D366]/20 group-hover:border-[#25D366]/45"
              >
                <MessageCircle size={22} />
              </span>
              <ArrowUpRight
                ref={(el) => {
                  arrowRefs.current[0] = el;
                }}
                size={18}
                className="text-ink-muted group-hover:text-[#16A34A] transition-colors duration-300"
              />
            </div>
            <span
              className="relative z-10 text-[0.65rem] font-medium tracking-widest uppercase text-brand mb-1.5"
              style={{ transform: "translateZ(14px)" }}
            >
              Start a Project
            </span>
            <h3
              className="relative z-10 font-serif text-2xl font-normal text-ink group-hover:text-ink-strong transition-colors duration-300 mb-2"
              style={{ transform: "translateZ(18px)" }}
            >
              WhatsApp Direct
            </h3>
            <p
              className="relative z-10 text-xs sm:text-sm text-ink-muted leading-relaxed mb-6"
              style={{ transform: "translateZ(10px)" }}
            >
              Sometimes, the best ideas start with a simple conversation. Share your goals and what you&apos;re looking for.
            </p>
            <span
              className="relative z-10 text-sm font-medium text-ink-strong pt-4 border-t border-ink/10 mt-auto"
              style={{ transform: "translateZ(12px)" }}
            >
              {SITE_CONFIG.whatsappNumber}
            </span>
          </a>

          <a
            href={`mailto:${SITE_CONFIG.email}`}
            ref={(el) => {
              cardRefs.current[1] = el;
            }}
            style={{ opacity: 0, transformStyle: "preserve-3d" }}
            className="theme-card-elevated group relative bg-surface border border-ink/10 hover:border-brand/45 rounded-xl p-6 sm:p-7 flex flex-col transition-[border-color,box-shadow] duration-300 [box-shadow:var(--card-shadow)] hover:shadow-[0_24px_48px_-16px_rgba(6,214,160,0.2)] will-change-transform"
          >
            <CardGlowOverlay
              hairlineRef={(el) => {
                hairlineRefs.current[1] = el;
              }}
              glareRef={(el) => {
                glareRefs.current[1] = el;
              }}
            />

            <div
              className="relative z-10 flex justify-between items-center mb-6"
              style={{ transform: "translateZ(20px)" }}
            >
              <span
                ref={(el) => {
                  iconRefs.current[1] = el;
                }}
                className="w-11 h-11 rounded-lg flex items-center justify-center bg-brand/10 [.light_&]:bg-[#D1F3DD]/80 text-brand border border-brand/20 [.light_&]:border-[#1BC88C]/40 transition-colors duration-300 group-hover:bg-brand/20 group-hover:border-brand/50"
              >
                <Mail size={22} />
              </span>
              <ArrowUpRight
                ref={(el) => {
                  arrowRefs.current[1] = el;
                }}
                size={18}
                className="text-ink-muted group-hover:text-brand transition-colors duration-300"
              />
            </div>
            <span
              className="relative z-10 text-[0.65rem] font-medium tracking-widest uppercase text-brand mb-1.5"
              style={{ transform: "translateZ(14px)" }}
            >
              Direct Email
            </span>
            <h3
              className="relative z-10 font-serif text-2xl font-normal text-ink group-hover:text-ink-strong transition-colors duration-300 mb-2"
              style={{ transform: "translateZ(18px)" }}
            >
              Project Inquiry
            </h3>
            <p
              className="relative z-10 text-xs sm:text-sm text-ink-muted leading-relaxed mb-6"
              style={{ transform: "translateZ(10px)" }}
            >
              Tell us a little about your idea, your goals, and what you&apos;re looking for. Good things start with a conversation.
            </p>
            <span
              className="relative z-10 text-sm font-medium text-ink-strong pt-4 border-t border-ink/10 mt-auto break-all"
              style={{ transform: "translateZ(12px)" }}
            >
              {SITE_CONFIG.email}
            </span>
          </a>

          <div
            ref={(el) => {
              cardRefs.current[2] = el;
            }}
            style={{ opacity: 0, transformStyle: "preserve-3d" }}
            className="theme-card-elevated group relative sm:col-span-2 lg:col-span-1 bg-surface border border-ink/10 hover:border-brand/45 rounded-xl p-6 sm:p-7 flex flex-col transition-[border-color,box-shadow] duration-300 [box-shadow:var(--card-shadow)] hover:shadow-[0_24px_48px_-16px_rgba(6,214,160,0.2)] will-change-transform"
          >
            <CardGlowOverlay
              hairlineRef={(el) => {
                hairlineRefs.current[2] = el;
              }}
              glareRef={(el) => {
                glareRefs.current[2] = el;
              }}
            />

            <div
              className="relative z-10 flex justify-between items-center mb-6"
              style={{ transform: "translateZ(20px)" }}
            >
              <span
                ref={(el) => {
                  iconRefs.current[2] = el;
                }}
                className="w-11 h-11 rounded-lg flex items-center justify-center bg-surface-alt text-ink border border-ink/10 transition-colors duration-300 group-hover:bg-brand/15 group-hover:text-brand group-hover:border-brand/35"
              >
                <Sparkles size={22} />
              </span>
            </div>
            <span
              className="relative z-10 text-[0.65rem] font-medium tracking-widest uppercase text-brand mb-1.5"
              style={{ transform: "translateZ(14px)" }}
            >
              Social Channels
            </span>
            <h3
              className="relative z-10 font-serif text-2xl font-normal text-ink group-hover:text-ink-strong transition-colors duration-300 mb-2"
              style={{ transform: "translateZ(18px)" }}
            >
              Connect Online
            </h3>
            <p
              className="relative z-10 text-xs sm:text-sm text-ink-muted leading-relaxed mb-6"
              style={{ transform: "translateZ(10px)" }}
            >
              Connect with Zenerix across social platforms or fill out our structured project form.
            </p>
            <div
              className="relative z-10 flex flex-wrap gap-2 pt-4 border-t border-ink/10 mt-auto"
              style={{ transform: "translateZ(16px)" }}
            >
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-ink-muted hover:text-brand bg-surface-alt border border-ink/10 hover:border-brand/35 px-3 py-1.5 rounded transition-all"
              >
                Instagram
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-ink-muted hover:text-brand bg-surface-alt border border-ink/10 hover:border-brand/35 px-3 py-1.5 rounded transition-all"
              >
                LinkedIn
              </a>
              <Link
                href="/contact"
                className="theme-cta-btn text-xs text-brand-ink font-semibold bg-brand hover:bg-brand-hover px-3 py-1.5 rounded transition-all"
              >
                Contact Form
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
