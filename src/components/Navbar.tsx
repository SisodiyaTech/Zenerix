"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { Moon, Sun } from "lucide-react";
import { useLenisScroll, useTheme } from "@/components/ClientShell";

const NAV_LINKS = [
  { label: "Home", to: "/", isRoute: true },
  { label: "About Us", to: "/#about", isRoute: false, hash: "#about" },
  { label: "Services", to: "/#services", isRoute: false, hash: "#services" },
  { label: "Our Work", to: "/work", isRoute: true },
  { label: "Contact", to: "/contact", isRoute: true },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const lastScrollY = useRef(0);
  const hidden = useRef(false);
  const pathname = usePathname();
  const router = useRouter();
  const { scrollTo } = useLenisScroll();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced && navRef.current) {
      gsap.set(navRef.current, { y: 0, opacity: 1 });
    } else {
      gsap.fromTo(
        navRef.current,
        { y: -16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.9 }
      );
    }

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);

      if (y > lastScrollY.current && y > 200 && !hidden.current) {
        gsap.to(navRef.current, {
          y: "-100%",
          duration: 0.38,
          ease: "power2.inOut",
        });
        hidden.current = true;
      } else if (y < lastScrollY.current && hidden.current) {
        gsap.to(navRef.current, {
          y: "0%",
          duration: 0.38,
          ease: "power2.inOut",
        });
        hidden.current = false;
      }

      lastScrollY.current = y;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: (typeof NAV_LINKS)[number]
  ) => {
    setMenuOpen(false);
    if (!link.isRoute && link.hash && pathname === "/") {
      e.preventDefault();
      scrollTo(link.hash);
    } else if (link.to === "/" && pathname === "/") {
      e.preventDefault();
      scrollTo(0);
    } else if (!link.isRoute) {
      e.preventDefault();
      router.push(link.to);
    }
  };

  const isLight = mounted && theme === "light";
  const toggleLabel = isLight ? "Switch to dark theme" : "Switch to light theme";
  const overHero = pathname === "/" && !scrolled && !menuOpen;

  return (
    <>
      <nav
        ref={navRef}
        style={{ opacity: 0 }}
        aria-label="Primary Navigation"
        className={`fixed top-0 inset-x-0 z-50 flex items-center justify-between px-5 sm:px-8 lg:px-16 transition-all duration-400 ${
          overHero
            ? "bg-black/50 backdrop-blur-md border-b border-white/10 py-4 sm:py-5"
            : "bg-canvas/90 backdrop-blur-xl border-b border-ink/10 py-3.5 [box-shadow:var(--nav-scrolled-shadow)]"
        }`}
      >
        <Link href="/" className="group flex items-center gap-2.5 shrink-0">
          <img
            src="/brand/logo-mark.png"
            alt="Zenerix Mark"
            width={34}
            height={34}
            className={`${overHero ? "" : "zenerix-brand-img "}h-8 max-h-8 w-auto max-w-[34px] object-contain drop-shadow-[0_0_10px_rgba(6,214,160,0.35)] group-hover:scale-105 group-hover:drop-shadow-[0_0_16px_rgba(6,214,160,0.6)] transition-all`}
          />
          <img
            src="/brand/logo-wordmark.png"
            alt="Zenerix"
            width={110}
            height={18}
            className={`${overHero ? "" : "zenerix-brand-img "}h-[18px] max-h-[18px] w-auto max-w-[110px] object-contain opacity-95`}
          />
        </Link>

        <ul className="hidden lg:flex items-center gap-7 xl:gap-9 list-none whitespace-nowrap">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.isRoute &&
              (link.to === "/"
                ? pathname === "/"
                : pathname.startsWith(link.to));
            return (
              <li key={link.label}>
                <Link
                  href={link.to}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`group relative font-sans text-xs uppercase tracking-widest transition-colors py-1 ${
                    overHero
                      ? isActive
                        ? "text-[#06D6A0] font-medium"
                        : "text-white/90 hover:text-white"
                      : isActive
                        ? "text-brand font-medium"
                        : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-px transition-all duration-300 ${
                      overHero
                        ? "bg-[#06D6A0] shadow-[0_0_8px_#06D6A0]"
                        : "bg-brand shadow-[0_0_8px_var(--accent)]"
                    } ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={toggleLabel}
            title={toggleLabel}
            className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
              overHero
                ? "border-white/25 bg-white/10 hover:bg-white/20 hover:border-[#06D6A0]/60 text-white hover:text-[#06D6A0]"
                : "border-ink/15 bg-surface/85 [.light_&]:bg-surface [.light_&]:shadow-[0_2px_10px_rgba(15,15,15,0.08)] hover:border-brand/50 hover:bg-surface-alt text-ink-muted hover:text-brand"
            }`}
          >
            {isLight ? (
              <Moon size={16} strokeWidth={1.8} />
            ) : (
              <Sun size={16} strokeWidth={1.8} />
            )}
          </button>

          <Link
            href="/contact"
            className={`inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider px-6 py-2.5 rounded transition-all hover:-translate-y-0.5 whitespace-nowrap ${
              overHero
                ? "text-[#070A09] bg-[#1BC88C] hover:bg-[#06D6A0] shadow-[0_8px_24px_rgba(0,0,0,0.28)]"
                : "theme-cta-btn text-brand-ink bg-brand hover:bg-brand-hover [box-shadow:var(--cta-shadow)] hover:[box-shadow:var(--cta-hover-shadow)]"
            }`}
          >
            Let&apos;s Talk
          </Link>
        </div>

        {/* Mobile / Tablet Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={toggleLabel}
            title={toggleLabel}
            className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
              overHero
                ? "border-white/25 bg-white/10 hover:bg-white/20 hover:border-[#06D6A0]/60 text-white hover:text-[#06D6A0]"
                : "border-ink/15 bg-surface/85 [.light_&]:bg-surface [.light_&]:shadow-[0_2px_8px_rgba(15,15,15,0.08)] hover:border-brand/50 text-ink-muted hover:text-brand"
            }`}
          >
            {isLight ? (
              <Moon size={16} strokeWidth={1.8} />
            ) : (
              <Sun size={16} strokeWidth={1.8} />
            )}
          </button>

          <button
            type="button"
            className="flex flex-col gap-1.5 p-2 cursor-pointer"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span
              className={`block w-6 h-[2px] transition-transform duration-300 origin-center ${
                overHero ? "bg-white" : "bg-ink"
              } ${menuOpen ? "translate-y-2 rotate-45 !bg-brand" : ""}`}
            />
            <span
              className={`block w-6 h-[2px] transition-opacity duration-300 ${
                overHero ? "bg-white" : "bg-ink"
              } ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-6 h-[2px] transition-transform duration-300 origin-center ${
                overHero ? "bg-white" : "bg-ink"
              } ${menuOpen ? "-translate-y-2 -rotate-45 !bg-brand" : ""}`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet Menu Drawer */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 bg-canvas/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-6 px-6 py-20 overflow-y-auto transition-all duration-400 lg:hidden ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <img
          src="/brand/logo-mark.png"
          alt="Zenerix"
          width={56}
          height={56}
          className="zenerix-brand-img w-14 h-auto max-w-[56px] object-contain drop-shadow-[0_0_20px_rgba(6,214,160,0.4)] mb-4"
        />
        {NAV_LINKS.map((link) => (
          <Link
            key={link.label}
            href={link.to}
            onClick={(e) => handleNavClick(e, link)}
            className="font-display text-3xl font-medium tracking-tight text-ink hover:text-brand transition-colors"
          >
            {link.label}
          </Link>
        ))}

        <button
          type="button"
          onClick={toggleTheme}
          className="mt-2 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-ink/15 bg-surface text-xs uppercase tracking-widest text-ink-muted hover:text-brand hover:border-brand/45 transition-colors cursor-pointer"
        >
          {isLight ? <Moon size={14} /> : <Sun size={14} />}
          <span>{isLight ? "Switch to Dark Theme" : "Switch to Light Theme"}</span>
        </button>

        <Link
          href="/contact"
          onClick={() => setMenuOpen(false)}
          className="theme-cta-btn mt-2 font-sans text-xs font-semibold uppercase tracking-wider text-brand-ink bg-brand hover:bg-brand-hover px-8 py-3.5 rounded [box-shadow:var(--cta-shadow)]"
        >
          Let&apos;s Talk
        </Link>
      </div>
    </>
  );
}
