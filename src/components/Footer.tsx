import React from "react";
import Link from "next/link";
import { SERVICES } from "@/data/zenerixData";
import { SITE_CONFIG } from "@/lib/siteConfig";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Our Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="pt-14 sm:pt-16 pb-20 sm:pb-12 border-t border-ink/10 relative bg-canvas transition-colors">
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-10 lg:gap-12 pb-12 sm:pb-14 border-b border-ink/10">
          <div className="col-span-2 lg:col-span-5 max-w-md space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <img
                src="/brand/logo-mark.png"
                alt="Zenerix Mark"
                width={34}
                height={34}
                loading="lazy"
                className="zenerix-brand-img h-8 max-h-8 w-auto max-w-[34px] object-contain drop-shadow-[0_0_10px_rgba(6,214,160,0.35)]"
              />
              <img
                src="/brand/logo-wordmark.png"
                alt="Zenerix"
                width={110}
                height={18}
                loading="lazy"
                className="zenerix-brand-img h-[18px] max-h-[18px] w-auto max-w-[110px] object-contain opacity-95"
              />
            </Link>
            <p className="text-xs uppercase tracking-widest text-brand font-semibold">
              ZENERIX — {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm text-ink-muted leading-relaxed">
              We create digital experiences, distinctive brand identities, and intelligent solutions to help businesses move forward in a connected world.
            </p>
          </div>

          <div className="col-span-1 lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand mb-4 sm:mb-5">
              Navigation
            </p>
            <ul className="flex flex-col gap-2.5 sm:gap-3 list-none">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[13px] sm:text-sm text-ink-muted hover:text-ink transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand mb-4 sm:mb-5">
              Services
            </p>
            <ul className="flex flex-col gap-2.5 sm:gap-3 list-none">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="text-[13px] sm:text-sm text-ink-muted hover:text-ink transition-colors leading-snug block"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-2 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand mb-4 sm:mb-5">
              Let&apos;s Connect
            </p>
            <p className="text-sm text-ink-muted leading-relaxed">
              Have an idea or a project in mind? We&apos;d love to hear from you.
            </p>
            <div className="pt-1 flex flex-col gap-2">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-sm text-ink hover:text-brand transition-colors font-medium break-all"
              >
                {SITE_CONFIG.email}
              </a>
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-ink-muted hover:text-brand transition-colors"
              >
                Instagram
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-ink-muted hover:text-brand transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 sm:pr-20 flex flex-wrap justify-between items-center gap-4 text-xs text-ink-muted">
          <p>{SITE_CONFIG.copyright}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link
              href="/privacy-policy"
              className="hover:text-ink transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="hover:text-ink transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
