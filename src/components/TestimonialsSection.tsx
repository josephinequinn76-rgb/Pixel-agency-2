import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/agencyData';
import { KineticHeading } from './KineticHeading';

export const TestimonialsSection: React.FC = () => {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS_DATA[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="overflow-hidden section-pad hairline-t bg-[#ffffff]"
    >
      <div className="agency-container">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <p className="text-eyebrow">09 · Client Perspectives</p>
            <KineticHeading
              id="testimonials-heading"
              className="font-display text-[clamp(1.9rem,3.6vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-[#0a0a0d]"
              segments={[
                { text: 'Review architecture ready for' },
                { text: 'verified partner feedback.', editorial: true, underline: true },
              ]}
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous review"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#0a0a0d]/25 bg-[#ffffff] text-[#0a0a0d] transition-colors hover:border-[#0047ff] hover:text-[#0047ff]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next review"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#0a0a0d]/25 bg-[#ffffff] text-[#0a0a0d] transition-colors hover:border-[#0047ff] hover:text-[#0047ff]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="rounded-lg border border-[#0a0a0d]/16 bg-[#f5f4ef] p-7 sm:p-11">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-8 space-y-5">
                <div className="flex items-center gap-1 text-[#0047ff]" aria-label={`${current.rating} out of 5 stars`}>
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>

                <blockquote className="font-serif-editorial italic text-[clamp(1.3rem,2.3vw,2rem)] font-medium leading-[1.35] text-[#0a0a0d]">
                  &ldquo;{current.feedback}&rdquo;
                </blockquote>
              </div>

              <div className="lg:col-span-4 space-y-3 border-t border-[#0a0a0d]/14 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0047ff]">
                  {current.label}
                </p>
                <p className="text-sm font-semibold text-[#0a0a0d]">{current.projectType}</p>
                <p className="font-mono text-xs text-[#686d7b]">{current.region}</p>
                <p className="pt-2 text-xs leading-relaxed text-[#686d7b]">
                  Pixel Agency publishes only genuine client testimonials. Placeholder entries are
                  marked clearly until verified partner quotes are supplied.
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between border-t border-[#0a0a0d]/12 pt-5">
            <span className="font-mono text-xs text-[#686d7b] tabular-nums">
              0{index + 1} / 0{TESTIMONIALS_DATA.length}
            </span>
            <div className="flex items-center gap-2">
              {TESTIMONIALS_DATA.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`Show review ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === index ? 'w-8 bg-[#0047ff]' : 'w-2 bg-[#0a0a0d]/25'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
