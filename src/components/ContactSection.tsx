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

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(ctaRef.current, { y: 0, opacity: 1 });
        if (cardsRef.current) {
          gsap.set(cardsRef.current.children, { y: 0, opacity: 1 });
        }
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

      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="py-14 sm:py-16 md:py-24 border-t border-[#E6FBF6]/10 relative"
      id="contact"
      ref={sectionRef}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
        {/* Radial-Glow Showcase CTA Banner */}
        <div
          className="text-center py-12 sm:py-20 px-5 sm:px-12 relative overflow-hidden bg-gradient-to-b from-[#0C4137]/35 to-[#070A09]/80 border border-[#06D6A0]/20 rounded-2xl mb-10 sm:mb-16"
          ref={ctaRef}
          style={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(6,214,160,0.12)_0%,transparent_70%)] pointer-events-none" />

          <div className="relative z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#06D6A0]/10 border border-[#06D6A0]/20 text-[0.7rem] uppercase tracking-widest text-[#06D6A0] mb-5">
            <Sparkles size={12} />
            <span>{CTA_SECTION.badge}</span>
          </div>

          <h2 className="relative z-10 font-serif text-[clamp(2.2rem,5.5vw,4.5rem)] font-light tracking-tight leading-[1.08] text-[#E6FBF6] mb-4">
            {CTA_SECTION.titleLine1}
            <br />
            <em className="italic text-[#06D6A0]">{CTA_SECTION.titleAccent}</em>
          </h2>

          <p className="relative z-10 text-sm sm:text-base text-[#8AA49E] max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-10">
            {CTA_SECTION.description}
          </p>

          <div className="relative z-10 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center items-stretch sm:items-center max-w-md sm:max-w-none mx-auto">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 font-sans text-xs font-semibold uppercase tracking-wider text-[#070A09] bg-[#06D6A0] hover:bg-[#09D5A0] px-7 py-3.5 rounded transition-all duration-300 hover:-translate-y-0.5 shadow-[0_0_24px_rgba(6,214,160,0.3)]"
            >
              <span>{CTA_SECTION.primaryCta}</span>
            </Link>

            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center justify-center gap-2.5 font-sans text-xs font-medium tracking-wide text-[#E6FBF6] bg-[#141E1B] hover:bg-[#1A2824] hover:text-[#06D6A0] border border-[#E6FBF6]/10 hover:border-[#06D6A0]/30 px-7 py-3.5 rounded transition-all duration-300 hover:-translate-y-0.5"
            >
              <Mail size={16} />
              <span>{CTA_SECTION.secondaryCta}</span>
            </a>
          </div>
        </div>

        {/* 3-Column Direct Connect Card Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
          ref={cardsRef}
        >
          <a
            href={SITE_CONFIG.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[#0E1513] border border-[#E6FBF6]/10 hover:border-[#06D6A0]/30 rounded-xl p-6 sm:p-7 flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_36px_-12px_rgba(6,214,160,0.12)]"
          >
            <div className="flex justify-between items-center mb-6">
              <span className="w-11 h-11 rounded-lg flex items-center justify-center bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20">
                <MessageCircle size={22} />
              </span>
              <ArrowUpRight
                size={18}
                className="text-[#8AA49E] group-hover:text-[#06D6A0] transition-all"
              />
            </div>
            <span className="text-[0.65rem] font-medium tracking-widest uppercase text-[#06D6A0] mb-1.5">
              Start a Project
            </span>
            <h3 className="font-serif text-2xl font-normal text-[#E6FBF6] mb-2">
              WhatsApp Direct
            </h3>
            <p className="text-xs sm:text-sm text-[#8AA49E] leading-relaxed mb-6">
              Sometimes, the best ideas start with a simple conversation. Share your goals and what you&apos;re looking for.
            </p>
            <span className="text-sm font-medium text-white pt-4 border-t border-[#E6FBF6]/10 mt-auto">
              {SITE_CONFIG.whatsappNumber}
            </span>
          </a>

          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="group bg-[#0E1513] border border-[#E6FBF6]/10 hover:border-[#06D6A0]/30 rounded-xl p-6 sm:p-7 flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_36px_-12px_rgba(6,214,160,0.12)]"
          >
            <div className="flex justify-between items-center mb-6">
              <span className="w-11 h-11 rounded-lg flex items-center justify-center bg-[#06D6A0]/10 text-[#06D6A0] border border-[#06D6A0]/20">
                <Mail size={22} />
              </span>
              <ArrowUpRight
                size={18}
                className="text-[#8AA49E] group-hover:text-[#06D6A0] transition-all"
              />
            </div>
            <span className="text-[0.65rem] font-medium tracking-widest uppercase text-[#06D6A0] mb-1.5">
              Direct Email
            </span>
            <h3 className="font-serif text-2xl font-normal text-[#E6FBF6] mb-2">
              Project Inquiry
            </h3>
            <p className="text-xs sm:text-sm text-[#8AA49E] leading-relaxed mb-6">
              Tell us a little about your idea, your goals, and what you&apos;re looking for. Good things start with a conversation.
            </p>
            <span className="text-sm font-medium text-white pt-4 border-t border-[#E6FBF6]/10 mt-auto break-all">
              {SITE_CONFIG.email}
            </span>
          </a>

          <div className="sm:col-span-2 lg:col-span-1 bg-[#0E1513] border border-[#E6FBF6]/10 rounded-xl p-6 sm:p-7 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <span className="w-11 h-11 rounded-lg flex items-center justify-center bg-white/5 text-[#E6FBF6] border border-white/10">
                <Sparkles size={22} />
              </span>
            </div>
            <span className="text-[0.65rem] font-medium tracking-widest uppercase text-[#06D6A0] mb-1.5">
              Social Channels
            </span>
            <h3 className="font-serif text-2xl font-normal text-[#E6FBF6] mb-2">
              Connect Online
            </h3>
            <p className="text-xs sm:text-sm text-[#8AA49E] leading-relaxed mb-6">
              Connect with Zenerix across social platforms or fill out our structured project form.
            </p>
            <div className="flex flex-wrap gap-2 pt-4 border-t border-[#E6FBF6]/10 mt-auto">
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#8AA49E] hover:text-[#06D6A0] bg-[#141E1B] border border-[#E6FBF6]/10 hover:border-[#06D6A0]/30 px-3 py-1.5 rounded transition-all"
              >
                Instagram
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#8AA49E] hover:text-[#06D6A0] bg-[#141E1B] border border-[#E6FBF6]/10 hover:border-[#06D6A0]/30 px-3 py-1.5 rounded transition-all"
              >
                LinkedIn
              </a>
              <Link
                href="/contact"
                className="text-xs text-[#070A09] font-semibold bg-[#06D6A0] hover:bg-[#09D5A0] px-3 py-1.5 rounded transition-all"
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
