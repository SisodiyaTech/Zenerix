import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { BreadcrumbSchema } from "@/components/StructuredData";

export const metadata: Metadata = {
  title: "Terms of Service | Zenerix",
  description:
    "Read the Zenerix Terms of Service covering digital and creative services, project agreements, pricing, intellectual property rights, AI-generated content, and governing law.",
  alternates: {
    canonical: "/terms-of-service",
  },
  openGraph: {
    title: "Terms of Service | Zenerix",
    description:
      "Conditions governing access to the Zenerix website and client engagements.",
    url: `${SITE_CONFIG.siteUrl}/terms-of-service`,
  },
};

export default function TermsOfServicePage() {
  return (
    <main id="main-content" className="relative pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms-of-service" },
        ]}
      />

      <div className="max-w-[960px] mx-auto px-5 sm:px-8 lg:px-14">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-ink-muted hover:text-brand transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home
        </Link>

        <header className="pb-10 mb-12 border-b border-ink/10">
          <div className="text-[11px] uppercase tracking-[0.2em] text-brand mb-4">
            Legal Documentation
          </div>
          <h1 className="font-display text-[clamp(2.8rem,5vw,4.5rem)] font-semibold leading-[1.03] tracking-[-0.025em] text-ink mb-4">
            Terms of <em className="italic text-brand">Service</em>
          </h1>
          <p className="text-xs uppercase tracking-[0.16em] text-ink-muted">
            Last Updated: {SITE_CONFIG.lastUpdated}
          </p>
        </header>

        <article className="space-y-10 text-[15px] leading-[1.8] text-ink-muted">
          {/* 1. Introduction */}
          <section className="space-y-4">
            <h2 className="font-display text-3xl font-semibold text-ink">
              1. Introduction
            </h2>
            <p>Welcome to Zenerix.</p>
            <p>
              These Terms of Service explain the conditions under which you can
              access and use the Zenerix website and the services we provide.
            </p>
            <p>
              Zenerix offers a range of digital and creative solutions,
              including technology development, video production, digital
              marketing, creative branding, and AI-powered solutions.
            </p>
            <p>
              By accessing our website or engaging our services, you agree to
              these Terms of Service.
            </p>
            <p>
              If you do not agree with these terms, please refrain from using
              our website or services.
            </p>
          </section>

          {/* 2. Our Services */}
          <section className="space-y-5 pt-6 border-t border-ink/10">
            <h2 className="font-display text-3xl font-semibold text-ink">
              2. Our Services
            </h2>
            <p>
              Zenerix provides a range of digital and creative services,
              including:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-xl border border-ink/10 bg-surface/80 [box-shadow:var(--card-shadow)]">
                <h3 className="font-display text-base font-semibold text-ink mb-3">
                  Technology Solutions
                </h3>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Website Development</li>
                  <li>E-commerce Development</li>
                  <li>Web Application Development</li>
                </ul>
              </div>

              <div className="p-5 rounded-xl border border-ink/10 bg-surface/80 [box-shadow:var(--card-shadow)]">
                <h3 className="font-display text-base font-semibold text-ink mb-3">
                  Digital Marketing
                </h3>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Social Media Management</li>
                  <li>SEO Optimization</li>
                  <li>Meta and Google Advertising</li>
                  <li>Brand Promotion</li>
                </ul>
              </div>

              <div className="p-5 rounded-xl border border-ink/10 bg-surface/80 [box-shadow:var(--card-shadow)]">
                <h3 className="font-display text-base font-semibold text-ink mb-3">
                  Creative &amp; Branding
                </h3>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Logo Design</li>
                  <li>Brand Identity Design</li>
                  <li>Social Media Creatives</li>
                  <li>Posters and Banners</li>
                </ul>
              </div>

              <div className="p-5 rounded-xl border border-ink/10 bg-surface/80 [box-shadow:var(--card-shadow)]">
                <h3 className="font-display text-base font-semibold text-ink mb-3">
                  AI &amp; Automation
                </h3>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>AI Chatbots</li>
                  <li>Business Process Automation</li>
                  <li>AI-Powered Web Applications</li>
                </ul>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-ink/10 bg-surface/80 [box-shadow:var(--card-shadow)]">
              <h3 className="font-display text-base font-semibold text-ink mb-3">
                Video Production &amp; Editing
              </h3>
              <ul className="list-disc pl-5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm">
                <li>Social Media Videos and Reels</li>
                <li>YouTube Video Editing</li>
                <li>Podcast Editing</li>
                <li>Documentary Production</li>
                <li>Corporate and Promotional Videos</li>
                <li>Motion Graphics and VFX</li>
                <li>AI UGC Advertisements</li>
                <li>Product Advertisement Videos</li>
                <li>Short Films</li>
              </ul>
            </div>

            <p>
              The exact scope of work, deliverables, pricing, and project
              timelines will be discussed and agreed upon separately between
              Zenerix and the client before the project begins.
            </p>
          </section>

          {/* 3. Project Agreements */}
          <section className="space-y-4 pt-6 border-t border-ink/10">
            <h2 className="font-display text-3xl font-semibold text-ink">
              3. Project Agreements
            </h2>
            <p>
              Before starting a project, Zenerix and the client may mutually
              agree on the following details:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Project requirements and objectives.</li>
              <li>Scope of work and expected deliverables.</li>
              <li>Project timeline and milestones.</li>
              <li>Pricing and payment terms.</li>
              <li>Number of revisions included.</li>
              <li>Any additional services or specific requirements.</li>
            </ul>
            <p>
              The final details of each engagement will be governed by the
              relevant project agreement, proposal, or written confirmation.
            </p>
          </section>

          {/* 4. Payments and Pricing */}
          <section className="space-y-4 pt-6 border-t border-ink/10">
            <h2 className="font-display text-3xl font-semibold text-ink">
              4. Payments and Pricing
            </h2>
            <p>
              All service fees will be discussed and agreed upon with the client
              before work begins.
            </p>
            <p>
              Depending on the nature of the project, payment may be arranged
              through one or more of the following methods:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>An advance payment before the project starts.</li>
              <li>Payments based on agreed project milestones.</li>
              <li>Final payment before delivery or handover.</li>
              <li>Recurring payments for ongoing services.</li>
            </ul>
            <p>
              Clients are responsible for completing payments according to the
              agreed schedule.
            </p>
            <p>
              Any work requested outside the original project scope may involve
              additional charges. We will communicate these costs and obtain
              approval before proceeding.
            </p>
            <p>
              Applicable taxes and payment processing charges, where relevant,
              will be communicated as part of the commercial agreement.
            </p>
          </section>

          {/* 5. Revisions and Modifications */}
          <section className="space-y-4 pt-6 border-t border-ink/10">
            <h2 className="font-display text-3xl font-semibold text-ink">
              5. Revisions and Modifications
            </h2>
            <p>
              At Zenerix, we aim to deliver work that matches the agreed project
              requirements and expectations.
            </p>
            <p>
              The number of revisions included in a project will depend on the
              terms agreed upon before work begins.
            </p>
            <p>
              Requests that involve major changes to the original scope, design
              direction, or approved requirements may be considered additional
              work and may incur extra charges.
            </p>
          </section>

          {/* 6. Client Responsibilities */}
          <section className="space-y-4 pt-6 border-t border-ink/10">
            <h2 className="font-display text-3xl font-semibold text-ink">
              6. Client Responsibilities
            </h2>
            <p>To help projects run smoothly, clients agree to:</p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                Provide accurate project information and clearly communicate
                their requirements.
              </li>
              <li>
                Supply the necessary content, files, images, and other
                materials.
              </li>
              <li>
                Ensure they have the legal rights and permissions to use any
                materials they provide.
              </li>
              <li>
                Review project updates and share feedback within reasonable
                timelines.
              </li>
              <li>Complete payments according to the agreed terms.</li>
              <li>
                Avoid requesting work that violates applicable laws or the
                rights of third parties.
              </li>
            </ul>
            <p>
              Delays in providing information, feedback, or approvals may affect
              the agreed project timeline.
            </p>
          </section>

          {/* 7. Intellectual Property Rights */}
          <section className="space-y-4 pt-6 border-t border-ink/10">
            <h2 className="font-display text-3xl font-semibold text-ink">
              7. Intellectual Property Rights
            </h2>
            <p>Unless otherwise agreed in writing, the following conditions apply:</p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                Clients retain ownership of the materials they provide to
                Zenerix.
              </li>
              <li>
                Zenerix retains ownership of its pre-existing tools, frameworks,
                reusable components, processes, and internal resources.
              </li>
              <li>
                Ownership and usage rights for final project deliverables will
                be transferred or licensed according to the applicable project
                agreement, once the agreed payment obligations have been
                fulfilled.
              </li>
              <li>
                Third-party assets, fonts, plugins, software, and other licensed
                materials remain subject to their respective license terms.
              </li>
            </ul>
            <p>
              Zenerix may request permission to showcase completed projects in
              its portfolio, website, or promotional materials. We will not
              publicly display client work without appropriate permission.
            </p>
          </section>

          {/* 8. Third-Party Services and Tools */}
          <section className="space-y-4 pt-6 border-t border-ink/10">
            <h2 className="font-display text-3xl font-semibold text-ink">
              8. Third-Party Services and Tools
            </h2>
            <p>
              Some projects may require the use of third-party services,
              platforms, APIs, hosting providers, plugins, software, or AI
              tools.
            </p>
            <p>
              These services may have their own terms of use, pricing,
              limitations, and privacy policies.
            </p>
            <p>
              Zenerix is not responsible for independent changes, interruptions,
              or failures caused by third-party providers that are beyond our
              reasonable control.
            </p>
            <p>
              Any third-party subscriptions or recurring costs required for a
              project will be communicated to the client in advance.
            </p>
          </section>

          {/* 9. AI-Generated Content */}
          <section className="space-y-4 pt-6 border-t border-ink/10">
            <h2 className="font-display text-3xl font-semibold text-ink">
              9. AI-Generated Content
            </h2>
            <p>
              Some of our services may involve artificial intelligence tools for
              content creation, automation, editing, or application development.
            </p>
            <p>
              AI-generated content may require additional human review, editing,
              or modification before it is ready for use.
            </p>
            <p>
              Zenerix does not guarantee that AI-generated outputs will always
              be accurate, unique, error-free, or suitable for every intended
              purpose.
            </p>
            <p>
              Clients are responsible for reviewing and approving AI-assisted
              deliverables before using them commercially, subject to
              applicable laws and third-party license terms.
            </p>
          </section>

          {/* 10. Confidentiality */}
          <section className="space-y-4 pt-6 border-t border-ink/10">
            <h2 className="font-display text-3xl font-semibold text-ink">
              10. Confidentiality
            </h2>
            <p>
              At Zenerix, we respect the confidentiality of information shared
              by clients during project discussions and service delivery.
            </p>
            <p>
              We take reasonable steps to prevent the unauthorized disclosure of
              confidential information.
            </p>
            <p>
              Both parties are expected to handle confidential information
              responsibly and avoid sharing it with unauthorized individuals.
            </p>
            <p>
              Any additional confidentiality requirements can be documented in
              a separate agreement between the parties.
            </p>
          </section>

          {/* 11. Project Delays and Cancellation */}
          <section className="space-y-4 pt-6 border-t border-ink/10">
            <h2 className="font-display text-3xl font-semibold text-ink">
              11. Project Delays and Cancellation
            </h2>
            <p>
              Project timelines are estimates based on the agreed scope of work,
              the availability of required information, and timely feedback and
              approvals from the client.
            </p>
            <p>
              Delays may occur due to unforeseen circumstances, changes in
              project requirements, third-party dependencies, or delayed client
              approvals.
            </p>
            <p>
              If a client decides to cancel a project, the cancellation should
              be communicated to Zenerix in writing.
            </p>
            <p>
              Any payment adjustments, refunds, or outstanding amounts will be
              handled according to the agreed project terms and applicable law.
            </p>
          </section>

          {/* 12. Limitation of Liability */}
          <section className="space-y-4 pt-6 border-t border-ink/10">
            <h2 className="font-display text-3xl font-semibold text-ink">
              12. Limitation of Liability
            </h2>
            <p>
              To the extent permitted by applicable law, Zenerix shall not be
              held liable for indirect, incidental, or consequential losses
              arising from the use of our website or services.
            </p>
            <p>
              While we work to deliver services according to the agreed
              requirements, we do not guarantee specific business results,
              including sales, revenue, website traffic, advertising
              performance, search engine rankings, or audience engagement.
            </p>
            <p>
              Nothing in these Terms excludes or limits any liability that
              cannot legally be excluded or limited under applicable law.
            </p>
          </section>

          {/* 13. Prohibited Use */}
          <section className="space-y-4 pt-6 border-t border-ink/10">
            <h2 className="font-display text-3xl font-semibold text-ink">
              13. Prohibited Use
            </h2>
            <p>When using our website and services, you agree not to:</p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Use our website for unlawful purposes.</li>
              <li>
                Attempt to gain unauthorized access to our systems or
                infrastructure.
              </li>
              <li>Distribute malicious software or harmful content.</li>
              <li>
                Copy, reproduce, or misuse website content without permission.
              </li>
              <li>Submit false, misleading, or fraudulent information.</li>
              <li>
                Infringe the intellectual property or other legal rights of
                third parties.
              </li>
              <li>
                Interfere with the security, availability, or functionality of
                our website.
              </li>
            </ul>
            <p>
              Zenerix reserves the right to restrict access to its website or
              services when reasonably necessary and permitted by applicable
              law.
            </p>
          </section>

          {/* 14. Website Availability */}
          <section className="space-y-4 pt-6 border-t border-ink/10">
            <h2 className="font-display text-3xl font-semibold text-ink">
              14. Website Availability
            </h2>
            <p>
              We make reasonable efforts to keep our website accessible and
              functioning properly.
            </p>
            <p>
              However, we cannot guarantee uninterrupted access or completely
              error-free operation at all times.
            </p>
            <p>
              We reserve the right to update, modify, suspend, or discontinue
              website features whenever necessary.
            </p>
          </section>

          {/* 15. Changes to These Terms */}
          <section className="space-y-4 pt-6 border-t border-ink/10">
            <h2 className="font-display text-3xl font-semibold text-ink">
              15. Changes to These Terms
            </h2>
            <p>
              We may update or revise these Terms of Service from time to time
              to reflect changes in our services, business practices, or
              applicable legal requirements.
            </p>
            <p>
              Any revised terms will be published on this page with an updated
              Last Updated date.
            </p>
            <p>
              Your continued use of our website after changes become effective
              will be subject to the revised terms, to the extent permitted by
              applicable law.
            </p>
          </section>

          {/* 16. Governing Law and Jurisdiction */}
          <section className="space-y-4 pt-6 border-t border-ink/10">
            <h2 className="font-display text-3xl font-semibold text-ink">
              16. Governing Law and Jurisdiction
            </h2>
            <p>These Terms of Service are governed by the laws of India.</p>
            <p>
              Any disputes arising from these terms or the services provided by
              Zenerix will be subject to the jurisdiction of the competent courts
              located in {SITE_CONFIG.jurisdictionCityState}, subject to
              applicable law.
            </p>
          </section>

          {/* 17. Contact Information */}
          <section className="space-y-4 pt-6 border-t border-ink/10">
            <h2 className="font-display text-3xl font-semibold text-ink">
              17. Contact Information
            </h2>
            <p>
              If you have any questions regarding these Terms of Service,
              project agreements, or our services, please contact us:
            </p>
            <div className="p-6 rounded-2xl border border-ink/10 bg-surface/85 [box-shadow:var(--card-shadow)] space-y-2 text-ink">
              <p>
                <strong className="text-brand font-medium">Company:</strong>{" "}
                {SITE_CONFIG.name}
              </p>
              <p>
                <strong className="text-brand font-medium">Email:</strong>{" "}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-brand underline underline-offset-4"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p>
                <strong className="text-brand font-medium">Website:</strong>{" "}
                <a
                  href={SITE_CONFIG.siteUrl}
                  className="hover:text-brand underline underline-offset-4"
                >
                  {SITE_CONFIG.siteUrl}
                </a>
              </p>
              <p>
                <strong className="text-brand font-medium">Address:</strong>{" "}
                {SITE_CONFIG.address}
              </p>
            </div>
            <div className="pt-2 space-y-1 text-ink">
              <p>Thank you for choosing Zenerix.</p>
              <p>
                We look forward to working with you and building something
                meaningful together.
              </p>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
