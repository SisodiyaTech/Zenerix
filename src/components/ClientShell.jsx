'use client';

import { createContext, useContext, useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import ScrollToTop from './ScrollToTop';
import PageLoader from './PageLoader';
import CustomCursor from './CustomCursor';
import Navbar from './Navbar';
import WhatsAppFloat from './WhatsAppFloat';
import Footer from './Footer';
import VideoModal from './VideoModal';
import { showreel as showreelProject } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

const ShowreelContext = createContext({
  openShowreel: () => {},
});

export function useShowreel() {
  return useContext(ShowreelContext);
}

function SectionPlaceholder({ minHeight = '200px' }) {
  return (
    <div
      style={{
        minHeight,
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'transparent',
      }}
      aria-hidden="true"
    />
  );
}

export default function ClientShell({ children }) {
  const [loaded, setLoaded] = useState(false);
  const [showreel, setShowreel] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    if (!loaded) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      autoRaf: false,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, [loaded]);

  return (
    <ShowreelContext.Provider value={{ openShowreel: () => setShowreel(true) }}>
      <ScrollToTop />
      <PageLoader onComplete={() => setLoaded(true)} />
      <CustomCursor />
      <WhatsAppFloat />

      <div className="min-h-screen">
        <Navbar />
        {children}
        <Footer />
      </div>

      {showreel && (
        <VideoModal
          project={showreelProject}
          onClose={() => setShowreel(false)}
        />
      )}
    </ShowreelContext.Provider>
  );
}
