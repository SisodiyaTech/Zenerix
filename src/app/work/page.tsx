import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, PROCESS_DATA, MICROCOPY, CTA_SECTION } from "@/data/zenerixData";
import { BreadcrumbSchema } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Selected Works & Capabilities | Zenerix",
  description:
    "Explore Zenerix capabilities across Website Development, Video Production & Editing, Digital Marketing, Creative Branding, and AI & Automation.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "Selected Works & Capabilities | Zenerix",
    description:
      "Discover how Zenerix brings technology, creativity, and AI automation together to move modern businesses forward.",
    url: `${SITE_CONFIG.siteUrl}/work`,
  },
};

export default function WorkPage() {
  return (
    <main id="main-content" className="relative pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ]}
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
        {/* Page Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#06D6A0] mb-4 sm:mb-5 flex items-center gap-3">
            <span className="w-6 h-[1px] bg-[#06D6A0]/60" />
            {MICROCOPY.portfolioLabel}
          </div>
          <h1 className="font-serif text-[clamp(2.4rem,5.5vw,5rem)] font-light leading-[1.04] tracking-[-0.025em] text-[#E6FBF6] mb-5 sm:mb-6">
            Digital craft built around{" "}
            <em className="italic text-[#06D6A0]">real momentum.</em>
          </h1>
          <p className="text-[15.5px] leading-relaxed text-[#8AA49E]">
            {MICROCOPY.emptyPortfolio} Below is an overview of our core
            disciplines and the multidisciplinary craft we bring to every brand
            and digital product.
          </p>
        </div>

        {/* Disciplines Showcase Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-16 sm:mb-24">
          {SERVICES.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.slug}`}
              className="group relative flex flex-col justify-between p-6 sm:p-8 rounded-2xl border border-[#E6FBF6]/10 bg-[#0E1513]/75 hover:border-[#06D6A0]/45 hover:bg-[#141E1B]/80 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs tracking-[0.2em] text-[#06D6A0]">
                    {service.number}
                  </span>
                  <span className="w-9 h-9 rounded-full border border-[#E6FBF6]/15 flex items-center justify-center text-[#8AA49E] group-hover:bg-[#06D6A0] group-hover:text-[#070A09] group-hover:border-[#06D6A0] transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <h2 className="font-serif text-3xl font-light text-[#E6FBF6] group-hover:text-[#06D6A0] transition-colors mb-3">
                  {service.title}
                </h2>
                <p className="text-[14px] leading-relaxed text-[#8AA49E] mb-6">
                  {service.description}
                </p>
              </div>

              <div className="pt-5 border-t border-[#E6FBF6]/10 flex flex-wrap gap-2">
                {service.items.slice(0, 4).map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full border border-[#E6FBF6]/10 bg-[#070A09]/50 text-[11px] text-[#8AA49E]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Link>
          ))}

          {/* Direct Inquiry Card */}
          <Link
            href="/contact"
            className="group relative flex flex-col justify-between p-6 sm:p-8 rounded-2xl border border-[#06D6A0]/30 bg-gradient-to-br from-[#0E1513] via-[#141E1B] to-[#0C4137]/40 hover:border-[#06D6A0] transition-all duration-300"
          >
            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#06D6A0] mb-6">
                {CTA_SECTION.badge}
              </div>
              <h2 className="font-serif text-3xl font-light text-[#E6FBF6] mb-3">
                {CTA_SECTION.titleLine1}{" "}
                <em className="italic text-[#06D6A0]">
                  {CTA_SECTION.titleAccent}
                </em>
              </h2>
              <p className="text-[14px] leading-relaxed text-[#8AA49E]">
                {CTA_SECTION.description}
              </p>
            </div>
            <div className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#06D6A0]">
              {CTA_SECTION.primaryCta}
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </Link>
        </div>

        {/* Process Summary Strip */}
        <section className="rounded-2xl sm:rounded-3xl border border-[#E6FBF6]/10 bg-[#0E1513]/70 p-6 sm:p-8 md:p-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#06D6A0] mb-3">
                {PROCESS_DATA.badge}
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-light text-[#E6FBF6]">
                {PROCESS_DATA.titlePrefix}{" "}
                <em className="italic text-[#06D6A0]">
                  {PROCESS_DATA.titleAccent}
                </em>
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#06D6A0] text-[#070A09] text-xs font-medium uppercase tracking-[0.14em] hover:bg-[#09D5A0] transition-colors self-start md:self-auto"
            >
              {MICROCOPY.projectCta}
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {PROCESS_DATA.steps.map((step) => (
              <div
                key={step.step}
                className="p-5 rounded-xl border border-[#E6FBF6]/10 bg-[#070A09]/60 sm:[&:nth-child(5)]:col-span-2 lg:[&:nth-child(5)]:col-span-1"
              >
                <div className="text-[11px] tracking-[0.2em] text-[#06D6A0] mb-2">
                  {step.step}
                </div>
                <h3 className="font-serif text-2xl font-light text-[#E6FBF6] mb-2">
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#8AA49E]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
