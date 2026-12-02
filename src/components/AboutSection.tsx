import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Globe2 } from 'lucide-react';
import { STUDIO_ASSETS } from '../data/agencyData';
import { KineticHeading } from './KineticHeading';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!imageWrapRef.current || !imageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { yPercent: -8, scale: 1.08 },
        {
          yPercent: 8,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, imageWrapRef);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden section-pad hairline-t bg-[#ffffff]"
    >
      <div className="agency-container">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#0a0a0d]/12 pb-5">
          <p className="text-eyebrow">01 · About Pixel Agency</p>
          <span className="inline-flex items-center gap-2 font-mono text-xs text-[#434753]">
            <Globe2 className="h-3.5 w-3.5 text-[#0047ff]" aria-hidden="true" />
            <span>Worldwide Remote Delivery · All Time Zones</span>
          </span>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Visual Column with Parallax */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div
              ref={imageWrapRef}
              className="relative h-full min-h-[340px] overflow-hidden rounded-lg border border-[#0a0a0d]/20 bg-[#0a0a0d] lg:min-h-[520px]"
            >
              <img
                ref={imageRef}
                src={STUDIO_ASSETS.aboutStudio}
                alt="Architectural modern creative studio interior with steel framing and ultrawide design workstation"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0d]/85 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#80a6ff]">
                  Design × Engineering × AI Systems
                </p>
                <p className="mt-1.5 text-sm text-[#ffffff]/95">
                  Built for startups, growth-stage teams, and global digital brands.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between gap-10"
          >
            <div className="space-y-6">
              <KineticHeading
                id="about-heading"
                className="font-display text-[clamp(1.9rem,3.6vw,3.35rem)] font-bold leading-[1.08] tracking-tight text-[#0a0a0d] [text-wrap:balance]"
                segments={[
                  { text: 'Creative direction and modern engineering, built to' },
                  { text: 'convert attention', editorial: true, underline: true },
                  { text: 'into momentum.' },
                ]}
              />

              <p className="max-w-2xl text-base leading-relaxed text-[#434753] sm:text-[17px]">
                PIXEL AGENCY is a multidisciplinary digital creative and technology studio. Instead of
                splitting your brand across disconnected freelancers—one for UI, another for code,
                a third for video, and someone else for automation—we unite every layer of your
                digital presence under one coherent architecture.
              </p>

              <p className="max-w-2xl text-base leading-relaxed text-[#434753] sm:text-[17px]">
                Our philosophy is simple: clarity beats clutter, speed compounds trust, and every
                pixel must earn its place. Whether launching a flagship web application, streamlining
                operations with AI workflows, or producing cinematic product films, we ship work
                engineered for measurable growth.
              </p>
            </div>

            {/* Structured Approach Grid */}
            <div className="grid grid-cols-1 gap-6 border-t border-[#0a0a0d]/14 pt-8 sm:grid-cols-3">
              <div className="space-y-2">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0047ff]">
                  Who We Partner With
                </p>
                <p className="text-sm leading-relaxed text-[#434753]">
                  Ambitious startups, SaaS founders, e-commerce labels, and B2B leaders ready to
                  outgrow generic templates.
                </p>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0047ff]">
                  Integrated Craft
                </p>
                <p className="text-sm leading-relaxed text-[#434753]">
                  Brand systems, Figma prototypes, custom React/Next.js code, mobile apps, AI
                  automation, and 2D/3D motion.
                </p>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0047ff]">
                  Global Remote Model
                </p>
                <p className="text-sm leading-relaxed text-[#434753]">
                  Async-friendly communication, clear staging milestones, and reliable delivery
                  across every major time zone.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <MagneticButton variant="primary" onClick={scrollToContact}>
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
              <a
                href="#services"
                className="inline-flex min-h-[44px] items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#0a0a0d] underline decoration-[#0a0a0d]/30 underline-offset-4 transition-colors hover:text-[#0047ff] hover:decoration-[#0047ff]"
              >
                Explore 09 Services →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
