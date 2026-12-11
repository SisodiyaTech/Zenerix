"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { useLenisScroll } from "@/components/ClientShell";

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
  const lastScrollY = useRef(0);
  const hidden = useRef(false);
  const pathname = usePathname();
  const router = useRouter();
  const { scrollTo } = useLenisScroll();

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

  return (
    <>
      <nav
        ref={navRef}
        style={{ opacity: 0 }}
        aria-label="Primary Navigation"
        className={`fixed top-0 inset-x-0 z-50 flex items-center justify-between px-5 sm:px-8 lg:px-16 transition-all duration-400 ${
          scrolled || pathname !== "/"
            ? "bg-[#070A09]/90 backdrop-blur-xl border-b border-[#E6FBF6]/10 py-3.5 shadow-2xl"
            : "bg-transparent py-4 sm:py-5 border-b border-transparent"
        }`}
      >
        <Link href="/" className="group flex items-center gap-2.5 shrink-0">
          <img
            src="/brand/logo-mark.png"
            alt="Zenerix Mark"
            width={34}
            height={34}
            className="h-8 max-h-8 w-auto max-w-[34px] object-contain drop-shadow-[0_0_10px_rgba(6,214,160,0.35)] group-hover:scale-105 group-hover:drop-shadow-[0_0_16px_rgba(6,214,160,0.6)] transition-all"
          />
          <img
            src="/brand/logo-wordmark.png"
            alt="Zenerix"
            width={110}
            height={18}
            className="h-[18px] max-h-[18px] w-auto max-w-[110px] object-contain opacity-95"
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
                    isActive
                      ? "text-[#06D6A0] font-medium"
                      : "text-[#8AA49E] hover:text-[#E6FBF6]"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-px bg-[#06D6A0] shadow-[0_0_8px_#06D6A0] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          href="/contact"
          className="hidden lg:inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-[#070A09] bg-[#06D6A0] hover:bg-[#09D5A0] px-6 py-2.5 rounded transition-all shadow-[0_0_15px_rgba(6,214,160,0.25)] hover:shadow-[0_0_25px_rgba(6,214,160,0.5)] hover:-translate-y-0.5 whitespace-nowrap"
        >
          Let&apos;s Talk
        </Link>

        {/* Mobile / Tablet Toggle */}
        <button
          type="button"
          className="flex lg:hidden flex-col gap-1.5 p-2 cursor-pointer"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span
            className={`block w-6 h-[2px] bg-[#E6FBF6] transition-transform duration-300 origin-center ${
              menuOpen ? "translate-y-2 rotate-45 !bg-[#06D6A0]" : ""
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-[#E6FBF6] transition-opacity duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-[#E6FBF6] transition-transform duration-300 origin-center ${
              menuOpen ? "-translate-y-2 -rotate-45 !bg-[#06D6A0]" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile / Tablet Menu Drawer */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 bg-[#070A09]/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-6 px-6 py-20 overflow-y-auto transition-all duration-400 lg:hidden ${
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
          className="w-14 h-auto max-w-[56px] object-contain drop-shadow-[0_0_20px_rgba(6,214,160,0.4)] mb-4"
        />
        {NAV_LINKS.map((link) => (
          <Link
            key={link.label}
            href={link.to}
            onClick={(e) => handleNavClick(e, link)}
            className="font-serif text-3xl font-light tracking-wide text-[#E6FBF6] hover:text-[#06D6A0] transition-colors"
          >
            {link.label}
          </Link>
        ))}
        <Link
          href="/contact"
          onClick={() => setMenuOpen(false)}
          className="mt-4 font-sans text-xs font-semibold uppercase tracking-wider text-[#070A09] bg-[#06D6A0] px-8 py-3.5 rounded shadow-[0_0_20px_rgba(6,214,160,0.3)]"
        >
          Let&apos;s Talk
        </Link>
      </div>
    </>
  );
}
