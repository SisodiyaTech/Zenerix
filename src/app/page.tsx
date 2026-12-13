import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ReelBand from "@/components/ReelBand";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Zenerix | Web Development & Digital Solutions",
  description:
    "Zenerix provides website development, video editing, branding, digital marketing and AI automation solutions for businesses.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <main id="main-content" className="relative">
      <Hero />
      <ReelBand />
      <AboutSection />
      <ServicesSection />
      <ProcessSection />
      <FAQSection />
      <ContactSection />
    </main>
  );
}
