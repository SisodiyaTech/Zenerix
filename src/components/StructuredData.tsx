import React from "react";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { FAQS, SERVICES } from "@/data/zenerixData";

export default function StructuredData() {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: SITE_CONFIG.name,
        url: baseUrl,
        slogan: SITE_CONFIG.tagline,
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/brand/logo-mark.png`,
        },
        email: SITE_CONFIG.email,
        sameAs: [SITE_CONFIG.instagram, SITE_CONFIG.linkedin].filter(Boolean),
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: "Zenerix | Web Development & Digital Solutions",
        description:
          "Zenerix provides website development, video editing, branding, digital marketing and AI automation solutions for businesses.",
        publisher: { "@id": `${baseUrl}/#organization` },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${baseUrl}/#service`,
        name: SITE_CONFIG.name,
        url: baseUrl,
        image: `${baseUrl}/brand/hero-poster.webp`,
        description:
          "We combine technology, creativity, AI, and digital marketing to build powerful websites, create impactful content, and deliver smart digital solutions that grow your business. Is this conversation helpful so far?",
        provider: { "@id": `${baseUrl}/#organization` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Zenerix Digital & Creative Services",
          itemListElement: SERVICES.map((svc) => ({
            "@type": "OfferCatalog",
            name: svc.title,
            description: svc.description,
            url: `${baseUrl}/services/${svc.slug}`,
            itemListElement: svc.items.map((item) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: item },
            })),
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${baseUrl}/#faq`,
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
