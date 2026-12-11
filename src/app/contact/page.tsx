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
    <main id="main-content" className="relative pt-36 pb-28">
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />

      <div className="max-w-[1440px] mx-auto px-6 md:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column — Editorial Intro & Direct Conversation */}
          <div className="lg:col-span-5">
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#06D6A0] mb-5 flex items-center gap-3">
              <span className="w-6 h-[1px] bg-[#06D6A0]/60" />
              {CONTACT_PAGE_COPY.badge}
            </div>

            <h1 className="font-serif text-[clamp(2.8rem,5vw,4.6rem)] font-light leading-[1.03] tracking-[-0.025em] text-[#E6FBF6] mb-6">
              {CONTACT_PAGE_COPY.headline}
            </h1>

            <div className="space-y-4 text-[15px] leading-relaxed text-[#8AA49E] mb-12">
              {CONTACT_PAGE_COPY.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="p-7 rounded-2xl border border-[#E6FBF6]/10 bg-[#0E1513]/80 space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-light text-[#E6FBF6] mb-2">
                  {CONTACT_PAGE_COPY.directHeading}
                </h2>
                <p className="text-xs leading-relaxed text-[#8AA49E]">
                  {CONTACT_PAGE_COPY.directBody}
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-[#E6FBF6]/10">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center justify-between p-3.5 rounded-xl border border-[#E6FBF6]/10 bg-[#070A09]/60 hover:border-[#06D6A0]/45 transition-colors group"
                >
                  <span className="flex items-center gap-3 text-sm text-[#E6FBF6]">
                    <Mail className="w-4 h-4 text-[#06D6A0]" />
                    {SITE_CONFIG.email}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#8AA49E] group-hover:text-[#06D6A0]" />
                </a>

                <a
                  href={SITE_CONFIG.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl border border-[#E6FBF6]/10 bg-[#070A09]/60 hover:border-[#06D6A0]/45 transition-colors group"
                >
                  <span className="flex items-center gap-3 text-sm text-[#E6FBF6]">
                    <MessageCircle className="w-4 h-4 text-[#06D6A0]" />
                    WhatsApp ({SITE_CONFIG.whatsappNumber})
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#8AA49E] group-hover:text-[#06D6A0]" />
                </a>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href={SITE_CONFIG.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 p-3 rounded-xl border border-[#E6FBF6]/10 bg-[#070A09]/60 text-xs uppercase tracking-[0.14em] text-[#8AA49E] hover:text-[#06D6A0] hover:border-[#06D6A0]/40 transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    Instagram
                  </a>
                  <a
                    href={SITE_CONFIG.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 p-3 rounded-xl border border-[#E6FBF6]/10 bg-[#070A09]/60 text-xs uppercase tracking-[0.14em] text-[#8AA49E] hover:text-[#06D6A0] hover:border-[#06D6A0]/40 transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    LinkedIn
                  </a>
                </div>
              </div>

              <p className="text-xs italic text-[#8AA49E] pt-2 border-t border-[#E6FBF6]/10">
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
