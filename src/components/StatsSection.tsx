import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { STATS_CONFIG, type StatField } from '../data/agencyData';
import { KineticHeading } from './KineticHeading';

const AnimatedCounter: React.FC<{ item: StatField; active: boolean }> = ({
  item,
  active,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active || item.numericTarget === undefined) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(item.numericTarget);
      return;
    }

    let rafId = 0;
    const duration = 1100;
    const start = performance.now();
    const target = item.numericTarget;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, item.numericTarget]);

  if (item.numericTarget === undefined) {
    return (
      <span className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold tracking-tight text-[#ffffff]">
        {item.displayValue}
      </span>
    );
  }

  const formatted =
    item.numericTarget < 10 ? String(count).padStart(2, '0') : String(count);

  return (
    <span className="font-display text-[clamp(2.4rem,4.2vw,3.75rem)] font-bold tracking-tight text-[#4d88ff] tabular-nums">
      {formatted}
      {item.suffix ?? ''}
    </span>
  );
};

export const StatsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="stats"
      aria-labelledby="stats-heading"
      className="relative overflow-hidden section-pad border-t border-[#0a0a0d] bg-[#0a0a0d] text-[#ffffff]"
    >
      <div className="agency-container">
        <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#80a6ff]">
              05 · Studio Footprint &amp; Standards
            </p>
            <KineticHeading
              id="stats-heading"
              theme="dark"
              className="mt-3 font-display text-[clamp(1.85rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-tight text-[#ffffff]"
              segments={[
                { text: 'Built for' },
                { text: 'transparent execution', editorial: true, underline: true },
                { text: 'across every engagement.' },
              ]}
            />
          </div>
          <p className="max-w-md text-xs font-mono leading-relaxed text-[#9ba0ad]">
            Creative solutions across multiple industries — structured for verified outcome tracking
            and clear milestone accountability.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STATS_CONFIG.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-lg border border-[#ffffff]/15 bg-[#121319] p-7"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#9ba0ad]">
                  {stat.label}
                </p>
                <div className="mt-4">
                  <AnimatedCounter item={stat} active={inView} />
                </div>
              </div>

              <p className="mt-6 border-t border-[#ffffff]/12 pt-4 text-sm leading-relaxed text-[#c5c9d4]">
                {stat.statement}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
