import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink, Play } from 'lucide-react';
import { AI_VIDEO_DRIVE_URL, STUDIO_ASSETS } from '../data/agencyData';
import { KineticHeading } from './KineticHeading';

gsap.registerPlugin(ScrollTrigger);

const SHOWCASE_PANELS = [
  {
    id: 'websites',
    label: 'Websites & Interfaces',
    title: 'Editorial Web Architecture & Product Mockups',
    caption: 'Interactive landing pages, fintech dashboards, and sub-second React storefronts.',
    image: STUDIO_ASSETS.novaFinance,
    alt: 'Fintech web platform dark interface showcase inside sleek glass frame',
  },
  {
    id: 'mobile',
    label: 'Mobile App Craft',
    title: 'Gesture-Driven Native Mobile Experiences',
    caption: 'React Native & Flutter interfaces crafted for clarity on 375px to tablet displays.',
    image: STUDIO_ASSETS.orbitMobile,
    alt: 'Titanium smartphone angled on dark aluminum displaying mobile analytics app',
  },
  {
    id: 'branding',
    label: 'Branding & Packaging',
    title: 'Tactile Brand Systems & Luxury Art Direction',
    caption: 'Monograms, packaging systems, typography scales, and campaign art direction.',
    image: STUDIO_ASSETS.veloraLuxury,
    alt: 'Luxury matte black fragrance bottle and linen packaging on volcanic basalt stone',
  },
  {
    id: 'aivideo',
    label: 'AI Video & 3D Motion',
    title: 'Cinematic Product Commercials & Kinetic 2D/3D Films',
    caption: 'AI-directed hero spots, UGC performance creatives, and After Effects motion reels.',
    image: STUDIO_ASSETS.aurelCinema,
    alt: 'Cinematic frosted glass botanical serum commercial still in studio mist',
    driveUrl: AI_VIDEO_DRIVE_URL,
  },
];

export const CraftInMotion: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!bannerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.craft-parallax-card',
        { y: 20 },
        {
          y: -16,
          ease: 'none',
          scrollTrigger: {
            trigger: bannerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, bannerRef);

    return () => ctx.revert();
  }, []);

  const activePanel = SHOWCASE_PANELS[activeIndex];

  return (
    <section
      id="craft-in-motion"
      ref={bannerRef}
      aria-label="Craft in motion showcase"
      className="relative overflow-hidden border-t border-[#0a0a0d] bg-[#0a0a0d] py-20 text-[#ffffff] sm:py-28 lg:py-32"
    >
      <div className="agency-container">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#80a6ff]">
              07 · Visual Craft Showcase
            </p>
            <KineticHeading
              id="craft-heading"
              theme="dark"
              className="mt-3 font-display text-[clamp(2.3rem,5.5vw,4.75rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-[#ffffff]"
              segments={[
                { text: 'CRAFT IN' },
                { text: 'MOTION.', editorial: true, underline: true },
              ]}
            />
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#c5c9d4] sm:text-base">
            From high-converting website mockups and mobile apps to luxury branding, AI commercials,
            and 2D/3D kinetic storytelling—every medium works together.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              {SHOWCASE_PANELS.map((panel, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={panel.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex w-full items-center justify-between rounded-md border p-4 text-left transition-all duration-200 ${
                      selected
                        ? 'border-[#0047ff] bg-[#0047ff] text-[#ffffff]'
                        : 'border-[#ffffff]/15 bg-[#121319] text-[#ffffff] hover:border-[#4d88ff]'
                    }`}
                  >
                    <div>
                      <span
                        className={`font-mono text-[11px] uppercase tracking-wider ${
                          selected ? 'text-[#ffffff]/80' : 'text-[#9ba0ad]'
                        }`}
                      >
                        0{idx + 1} · Showcase
                      </span>
                      <div className="mt-1 font-display text-lg font-bold tracking-tight">
                        {panel.label}
                      </div>
                    </div>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        selected ? 'text-[#ffffff]' : 'text-[#9ba0ad]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <a
              href={AI_VIDEO_DRIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-md border border-[#ffffff]/18 bg-[#121319] p-5 transition-colors hover:border-[#4d88ff]"
            >
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#80a6ff]">
                <span>AI Video Portfolio on Google Drive</span>
                <Play className="h-3.5 w-3.5 text-[#80a6ff]" aria-hidden="true" />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#c5c9d4]">
                Browse the complete AI commercial &amp; motion production reel directly in Google
                Drive.
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#ffffff] group-hover:text-[#80a6ff]">
                <span>Open Drive Folder</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </span>
            </a>
          </div>

          <div className="craft-parallax-card lg:col-span-8">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-lg border border-[#ffffff]/20 bg-[#121319] shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePanel.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="relative h-full w-full"
                >
                  <img
                    src={activePanel.image}
                    alt={activePanel.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full min-h-[340px] w-full object-cover lg:min-h-[460px]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0d]/92 via-[#0a0a0d]/25 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8 text-[#ffffff]">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#80a6ff]">
                        {activePanel.label}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-bold sm:text-2xl">
                        {activePanel.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm text-[#c5c9d4]">
                        {activePanel.caption}
                      </p>
                    </div>
                    {activePanel.driveUrl && (
                      <a
                        href={activePanel.driveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-sm bg-[#0047ff] px-4 text-xs font-semibold uppercase tracking-wider text-[#ffffff] hover:bg-[#0035c7]"
                      >
                        <span>Open Drive Reel</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
