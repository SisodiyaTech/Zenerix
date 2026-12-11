import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { BreadcrumbSchema } from "@/components/StructuredData";

export const metadata: Metadata = {
  title: "Privacy Policy | Zenerix",
  description:
    "Read the Zenerix Privacy Policy explaining what information we collect, how we use and store it, your privacy rights, and how we protect your personal information.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Zenerix",
    description:
      "How Zenerix collects, uses, retains, and safeguards personal information.",
    url: `${SITE_CONFIG.siteUrl}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main id="main-content" className="relative pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ]}
      />

      <div className="max-w-[960px] mx-auto px-5 sm:px-8 lg:px-14">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#8AA49E] hover:text-[#06D6A0] transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home
        </Link>

        <header className="pb-10 mb-12 border-b border-[#E6FBF6]/10">
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#06D6A0] mb-4">
            Legal Documentation
          </div>
          <h1 className="font-serif text-[clamp(2.8rem,5vw,4.5rem)] font-light leading-[1.03] tracking-[-0.025em] text-[#E6FBF6] mb-4">
            Privacy <em className="italic text-[#06D6A0]">Policy</em>
          </h1>
          <p className="text-xs uppercase tracking-[0.16em] text-[#8AA49E]">
            Last Updated: {SITE_CONFIG.lastUpdated}
          </p>
        </header>

        <article className="space-y-10 text-[15px] leading-[1.8] text-[#8AA49E]">
          {/* 1. Introduction */}
          <section className="space-y-4">
            <h2 className="font-serif text-3xl font-light text-[#E6FBF6]">
              1. Introduction
            </h2>
            <p>Welcome to Zenerix.</p>
            <p>
              At Zenerix, we value your privacy and take the protection of your
              personal information seriously.
            </p>
            <p>
              This Privacy Policy explains what information we collect, how we
              use and store it, and the steps we take to protect it when you
              visit our website, contact us, or use our services.
            </p>
            <p>
              By accessing or using our website, you acknowledge that you have
              read this Privacy Policy.
            </p>
          </section>

          {/* 2. Information We Collect */}
          <section className="space-y-5 pt-6 border-t border-[#E6FBF6]/10">
            <h2 className="font-serif text-3xl font-light text-[#E6FBF6]">
              2. Information We Collect
            </h2>
            <p>
              We may collect the following types of information when you
              interact with our website or services.
            </p>

            <div className="space-y-3">
              <h3 className="text-lg font-medium text-[#E6FBF6]">
                Personal Information
              </h3>
              <p>
                We may collect information that you voluntarily share with us
                when making an inquiry or requesting our services, including:
              </p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Full name</li>
                <li>Email address</li>
                <li>Phone number</li>
                <li>Company or business name</li>
                <li>Project details and requirements</li>
                <li>Any other information you choose to provide</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-medium text-[#E6FBF6]">
                Technical Information
              </h3>
              <p>
                When you visit our website, we may automatically collect certain
                technical information, depending on the tools and technologies
                we use. This may include:
              </p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>IP address</li>
                <li>Browser type and version</li>
                <li>Device information</li>
                <li>Website usage data</li>
                <li>Pages visited and interactions with our website</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-medium text-[#E6FBF6]">
                Cookies and Tracking Technologies
              </h3>
              <p>
                Our website may use cookies and similar technologies to improve
                your browsing experience, understand website traffic, and
                monitor website performance.
              </p>
              <p>
                You can manage or disable cookies through your browser settings.
                However, disabling certain cookies may affect how some website
                features work.
              </p>
            </div>
          </section>

          {/* 3. How We Use Your Information */}
          <section className="space-y-4 pt-6 border-t border-[#E6FBF6]/10">
            <h2 className="font-serif text-3xl font-light text-[#E6FBF6]">
              3. How We Use Your Information
            </h2>
            <p>
              We may use the information we collect for the following purposes:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>To respond to your inquiries and messages.</li>
              <li>
                To understand your business, goals, and project requirements.
              </li>
              <li>To provide and manage our services.</li>
              <li>
                To share project updates and other important information.
              </li>
              <li>
                To improve our website, services, and overall user experience.
              </li>
              <li>
                To maintain website security and prevent unauthorized
                activities.
              </li>
              <li>To meet applicable legal and regulatory requirements.</li>
            </ul>
          </section>

          {/* 4. Sharing of Information */}
          <section className="space-y-4 pt-6 border-t border-[#E6FBF6]/10">
            <h2 className="font-serif text-3xl font-light text-[#E6FBF6]">
              4. Sharing of Information
            </h2>
            <p>
              We respect your privacy and do not share your personal information
              with third parties except when necessary for legitimate business
              purposes or as permitted by applicable law.
            </p>
            <p>This may include sharing information with:</p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                Service providers and technology partners who help us operate
                our business.
              </li>
              <li>
                Hosting, analytics, communication, and payment service
                providers, where applicable.
              </li>
              <li>Legal authorities when disclosure is required by law.</li>
              <li>
                Other parties when you have given your consent or requested the
                disclosure.
              </li>
            </ul>
            <p>
              Third-party service providers may handle your information
              according to their own privacy policies and applicable
              agreements.
            </p>
          </section>

          {/* 5. Data Security */}
          <section className="space-y-4 pt-6 border-t border-[#E6FBF6]/10">
            <h2 className="font-serif text-3xl font-light text-[#E6FBF6]">
              5. Data Security
            </h2>
            <p>
              We take reasonable technical and organizational measures to
              protect your personal information from unauthorized access, loss,
              misuse, alteration, or disclosure.
            </p>
            <p>
              However, no method of electronic transmission or data storage is
              completely secure. While we work to protect your information, we
              cannot guarantee absolute security.
            </p>
          </section>

          {/* 6. Data Retention */}
          <section className="space-y-4 pt-6 border-t border-[#E6FBF6]/10">
            <h2 className="font-serif text-3xl font-light text-[#E6FBF6]">
              6. Data Retention
            </h2>
            <p>
              We keep personal information only for as long as reasonably
              necessary to fulfill the purposes described in this Privacy
              Policy, provide our services, resolve disputes, and meet
              applicable legal requirements.
            </p>
            <p>
              When your information is no longer needed, we take appropriate
              steps to delete or securely dispose of it, subject to any legal
              obligations that may require us to retain it.
            </p>
          </section>

          {/* 7. Your Privacy Rights */}
          <section className="space-y-4 pt-6 border-t border-[#E6FBF6]/10">
            <h2 className="font-serif text-3xl font-light text-[#E6FBF6]">
              7. Your Privacy Rights
            </h2>
            <p>Depending on the laws that apply to you, you may have the right to:</p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Request access to your personal information.</li>
              <li>
                Ask us to correct inaccurate or incomplete information.
              </li>
              <li>
                Request the deletion of your personal information, where
                applicable.
              </li>
              <li>
                Withdraw your consent when information is processed based on
                consent.
              </li>
              <li>
                Raise concerns about how your personal information is collected
                or used.
              </li>
            </ul>
            <p>
              If you would like to exercise any of these rights, please contact
              us using the details provided below.
            </p>
          </section>

          {/* 8. Third-Party Websites */}
          <section className="space-y-4 pt-6 border-t border-[#E6FBF6]/10">
            <h2 className="font-serif text-3xl font-light text-[#E6FBF6]">
              8. Third-Party Websites
            </h2>
            <p>
              Our website may include links to external websites, platforms, or
              services.
            </p>
            <p>
              Please note that Zenerix does not control the privacy practices or
              content of these third-party websites. We recommend reviewing
              their respective privacy policies before sharing any personal
              information with them.
            </p>
          </section>

          {/* 9. Children's Privacy */}
          <section className="space-y-4 pt-6 border-t border-[#E6FBF6]/10">
            <h2 className="font-serif text-3xl font-light text-[#E6FBF6]">
              9. Children&apos;s Privacy
            </h2>
            <p>
              Our website and services are not specifically intended for
              children to use independently.
            </p>
            <p>
              We do not knowingly collect personal information from children in
              violation of applicable laws. If you believe a child has shared
              personal information with us inappropriately, please contact us so
              we can review the situation and take appropriate action.
            </p>
          </section>

          {/* 10. Changes to This Privacy Policy */}
          <section className="space-y-4 pt-6 border-t border-[#E6FBF6]/10">
            <h2 className="font-serif text-3xl font-light text-[#E6FBF6]">
              10. Changes to This Privacy Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time to reflect
              changes in our business practices, technology, or applicable legal
              requirements.
            </p>
            <p>
              Any updates will be published on this page along with a revised Last
              Updated date.
            </p>
            <p>
              We encourage you to review this page periodically to stay
              informed about how we handle your information.
            </p>
          </section>

          {/* 11. Contact Us */}
          <section className="space-y-4 pt-6 border-t border-[#E6FBF6]/10">
            <h2 className="font-serif text-3xl font-light text-[#E6FBF6]">
              11. Contact Us
            </h2>
            <p>
              If you have any questions, concerns, or requests regarding this
              Privacy Policy or the way we handle your personal information, you
              can reach us through the following details:
            </p>
            <div className="p-6 rounded-2xl border border-[#E6FBF6]/10 bg-[#0E1513]/80 space-y-2 text-[#E6FBF6]">
              <p>
                <strong className="text-[#06D6A0] font-medium">Company:</strong>{" "}
                {SITE_CONFIG.name}
              </p>
              <p>
                <strong className="text-[#06D6A0] font-medium">Email:</strong>{" "}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-[#06D6A0] underline underline-offset-4"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p>
                <strong className="text-[#06D6A0] font-medium">Website:</strong>{" "}
                <a
                  href={SITE_CONFIG.siteUrl}
                  className="hover:text-[#06D6A0] underline underline-offset-4"
                >
                  {SITE_CONFIG.siteUrl}
                </a>
              </p>
              <p>
                <strong className="text-[#06D6A0] font-medium">Address:</strong>{" "}
                {SITE_CONFIG.address}
              </p>
            </div>
            <p className="pt-2 text-[#E6FBF6]">
              Thank you for trusting Zenerix with your information.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
