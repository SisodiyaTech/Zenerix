import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICES, PROCESS_DATA, MICROCOPY, WHY_ZENERIX } from "@/data/zenerixData";
import { BreadcrumbSchema } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/lib/siteConfig";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found | Zenerix",
    };
  }

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `${SITE_CONFIG.siteUrl}/services/${service.slug}`,
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const otherServices = SERVICES.filter((item) => item.slug !== service.slug);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    serviceType: service.items.join(", "),
    url: `${SITE_CONFIG.siteUrl}/services/${service.slug}`,
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.siteUrl,
      email: SITE_CONFIG.email,
    },
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.title,
      itemListElement: service.items.map((subItem) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: subItem,
        },
      })),
    },
  };

  return (
    <main id="main-content" className="relative pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/work" },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16">
        <Link
          href="/#services"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-ink-muted hover:text-brand transition-colors mb-8 sm:mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          All Services
        </Link>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 pb-12 sm:pb-16 border-b border-ink/10">
          <div className="lg:col-span-7">
            <div className="text-[11px] uppercase tracking-[0.2em] text-brand mb-4 sm:mb-5 flex items-center gap-3">
              <span className="w-6 h-[1px] bg-brand/60" />
              Service {service.number} — {MICROCOPY.servicesLabel}
            </div>
            <h1 className="font-display text-[clamp(2.4rem,5.5vw,5rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-ink mb-5 sm:mb-6">
              {service.title}
            </h1>
            <p className="text-[15px] sm:text-[16px] md:text-[18px] leading-relaxed text-ink-muted max-w-2xl mb-8 sm:mb-10">
              {service.description}
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              <Link
                href="/contact"
                className="theme-cta-btn inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-brand text-brand-ink text-xs font-medium uppercase tracking-[0.14em] hover:bg-brand-hover transition-all duration-300"
              >
                {MICROCOPY.projectCta}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-ink/20 text-ink text-xs uppercase tracking-[0.14em] hover:border-brand hover:text-brand transition-colors"
              >
                Explore Capabilities
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-2xl border border-ink/10 bg-surface/90 [box-shadow:var(--card-shadow)]">
              <div className="text-[11px] uppercase tracking-[0.18em] text-brand mb-5">
                Core Deliverables
              </div>
              <ul className="space-y-4">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] text-ink pb-3 border-b border-ink/8 last:border-b-0 last:pb-0"
                  >
                    <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Why Zenerix + Workflow */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-16 border-b border-ink/10">
          <div className="lg:col-span-6">
            <div className="text-[11px] uppercase tracking-[0.2em] text-brand mb-3">
              {WHY_ZENERIX.badge}
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink mb-4">
              {WHY_ZENERIX.titlePrefix}{" "}
              <em className="italic text-brand">
                {WHY_ZENERIX.titleAccent}
              </em>
            </h2>
            <p className="text-[14.5px] leading-relaxed text-ink-muted mb-8">
              {WHY_ZENERIX.subtitle}
            </p>
            <div className="space-y-3">
              {WHY_ZENERIX.points.map((point) => (
                <div
                  key={point.number}
                  className="p-4 rounded-xl border border-ink/10 bg-surface/85 flex gap-4 [box-shadow:var(--card-shadow)]"
                >
                  <span className="text-xs tracking-[0.18em] text-brand pt-0.5">
                    {point.number}
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-ink mb-1">
                      {point.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-ink-muted">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="text-[11px] uppercase tracking-[0.2em] text-brand mb-3">
              {PROCESS_DATA.badge}
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink mb-8">
              {PROCESS_DATA.titlePrefix}{" "}
              <em className="italic text-brand">
                {PROCESS_DATA.titleAccent}
              </em>
            </h2>
            <div className="space-y-4">
              {PROCESS_DATA.steps.map((step) => (
                <div
                  key={step.step}
                  className="p-5 rounded-xl border border-ink/10 bg-surface/85 flex gap-5 [box-shadow:var(--card-shadow)]"
                >
                  <div className="text-xs tracking-[0.18em] text-brand pt-1">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-ink mb-1">
                      {step.title}
                    </h3>
                    <p className="text-[13.5px] leading-relaxed text-ink-muted">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Other Services */}
        <section className="pt-16">
          <div className="text-[11px] uppercase tracking-[0.2em] text-brand mb-4">
            More Capabilities
          </div>
          <h2 className="font-display text-3xl font-semibold text-ink mb-8">
            Explore other Zenerix disciplines
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                href={`/services/${other.slug}`}
                className="group p-6 rounded-2xl border border-ink/10 bg-surface/85 hover:border-brand/45 transition-all [box-shadow:var(--card-shadow)]"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs tracking-[0.2em] text-brand">
                    {other.number}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-brand transition-colors" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-ink group-hover:text-brand transition-colors mb-2">
                  {other.title}
                </h3>
                <p className="text-xs leading-relaxed text-ink-muted line-clamp-3">
                  {other.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
