'use client';

// ============================================================
// HomePage.jsx — Zenerix Media Home Experience (Next.js)
// ============================================================
import Hero from '../components/Hero';
import ReelBand from '../components/ReelBand';
import StatsStrip from '../components/StatsStrip';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import ProcessSection from '../components/ProcessSection';
import FAQSection from '../components/FAQSection';
import ContactSection from '../components/ContactSection';

export default function HomePage({ onWatchShowreel }) {
  return (
    <main>
      <Hero onWatchShowreel={onWatchShowreel} />
      <ReelBand />
      <StatsStrip />
      <ReelBand reverse />
      <AboutSection />
      <ServicesSection />
      <ProcessSection />
      <FAQSection />
      <ContactSection />
    </main>
  );
}
