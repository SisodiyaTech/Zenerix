import type { Metadata } from "next";
import { Mail, MessageCircle, ArrowUpRight, Instagram, Linkedin } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { CONTACT_PAGE_COPY } from "@/data/zenerixData";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { BreadcrumbSchema } from "@/components/StructuredData";

export const metadata: Metadata = {
  title: "Contact Zenerix — Start a Project",
  description:
    "Have an idea? Tell Zenerix about your goals for website development, video production, branding, digital marketing, or AI automation.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Zenerix — Start a Project",
    description:
      "Have an idea? Let's bring it to life together.",
    url: `${SITE_CONFIG.siteUrl}/contact`,
  },
};

export default function ContactPage() {
  return (
    <main id="main-content" className="relative pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column — Editorial Intro & Direct Conversation */}
          <div className="lg:col-span-5">
            <div className="text-[11px] uppercase tracking-[0.2em] text-brand mb-4 sm:mb-5 flex items-center gap-3">
              <span className="w-6 h-[1px] bg-brand/60" />
              {CONTACT_PAGE_COPY.badge}
            </div>

            <h1 className="font-display text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-ink mb-5 sm:mb-6">
              {CONTACT_PAGE_COPY.headline}
            </h1>

            <div className="space-y-4 text-[15px] leading-relaxed text-ink-muted mb-8 sm:mb-12">
              {CONTACT_PAGE_COPY.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="p-5 sm:p-7 rounded-2xl border border-ink/10 bg-surface/90 space-y-6 [box-shadow:var(--card-shadow)]">
              <div>
                <h2 className="font-display text-2xl font-semibold text-ink mb-2">
                  {CONTACT_PAGE_COPY.directHeading}
                </h2>
                <p className="text-xs leading-relaxed text-ink-muted">
                  {CONTACT_PAGE_COPY.directBody}
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-ink/10">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-ink/10 bg-field/85 hover:border-brand/45 transition-colors group"
                >
                  <span className="flex items-center gap-3 text-sm text-ink min-w-0 break-all">
                    <Mail className="w-4 h-4 text-brand shrink-0" />
                    <span className="truncate">{SITE_CONFIG.email}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-brand shrink-0" />
                </a>

                <a
                  href={SITE_CONFIG.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-ink/10 bg-field/85 hover:border-brand/45 transition-colors group"
                >
                  <span className="flex items-center gap-3 text-sm text-ink min-w-0">
                    <MessageCircle className="w-4 h-4 text-brand shrink-0" />
                    <span className="truncate">
                      WhatsApp ({SITE_CONFIG.whatsappNumber})
                    </span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-brand shrink-0" />
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <a
                    href={SITE_CONFIG.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 p-3 rounded-xl border border-ink/10 bg-field/85 text-xs uppercase tracking-[0.14em] text-ink-muted hover:text-brand hover:border-brand/40 transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    Instagram
                  </a>
                  <a
                    href={SITE_CONFIG.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 p-3 rounded-xl border border-ink/10 bg-field/85 text-xs uppercase tracking-[0.14em] text-ink-muted hover:text-brand hover:border-brand/40 transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    LinkedIn
                  </a>
                </div>
              </div>

              <p className="text-xs italic text-ink-muted pt-2 border-t border-ink/10">
                {CONTACT_PAGE_COPY.closingLine}
              </p>
            </div>
          </div>

          {/* Right Column — Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  );
}
