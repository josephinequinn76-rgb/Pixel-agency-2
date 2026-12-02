/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { HiringSection } from './components/HiringSection';
import { StatsSection } from './components/StatsSection';
import { TechShowcase } from './components/TechShowcase';
import { CraftInMotion } from './components/CraftInMotion';
import { ProcessSection } from './components/ProcessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import type { PortfolioProject } from './data/agencyData';

export default function App() {
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [contactTab, setContactTab] = useState<'brief' | 'booking'>('brief');
  const [cursorPos, setCursorPos] = useState({ x: -300, y: -300 });
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const onMove = (e: PointerEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const navigateToContactWithService = (serviceLabel: string) => {
    setPreselectedService(serviceLabel);
    setContactTab('brief');
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const openBooking = () => {
    setContactTab('booking');
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleStartFromWork = (project: PortfolioProject) => {
    const categoryToService: Record<PortfolioProject['category'], string> = {
      WEBSITES: 'Website Design & Development',
      'UI/UX': 'UI/UX Design',
      BRANDING: 'Branding & Graphic Design',
      'AI VIDEO': 'AI Video Production',
      ANIMATION: '2D/3D Animation & Video Editing',
      AUTOMATION: 'AI Automation & Workflows',
      'MOBILE APPS': 'Mobile App Development',
    };
    navigateToContactWithService(
      categoryToService[project.category] || 'Website Design & Development'
    );
  };

  const handleSelectEngagementMode = (modeTitle: string) => {
    const mapped =
      modeTitle === 'Hire One Expert'
        ? 'Hire One Dedicated Expert'
        : 'Full Creative Team / Multi-Service';
    navigateToContactWithService(mapped);
  };

  return (
    <div className="relative min-h-screen bg-[#ffffff] text-[#0a0a0d]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-[#0047ff] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#ffffff]"
      >
        Skip to main content
      </a>

      {/* Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-[2.5px] origin-left bg-[#0047ff]"
      />

      {/* Subtle desktop cursor ambient highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 hidden lg:block transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(0, 71, 255, 0.04), transparent 65%)`,
        }}
      />

      <Header onOpenBooking={openBooking} />

      <main id="main-content">
        <Hero />
        <AboutSection />
        <ServicesSection onSelectServiceForContact={navigateToContactWithService} />
        <PortfolioSection onStartProjectFromWork={handleStartFromWork} />
        <HiringSection onSelectEngagementMode={handleSelectEngagementMode} />
        <StatsSection />
        <TechShowcase />
        <CraftInMotion />
        <ProcessSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection
          preselectedService={preselectedService}
          activeTab={contactTab}
          onTabChange={setContactTab}
        />
      </main>

      <Footer onOpenBooking={openBooking} />
    </div>
  );
}
