import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MARQUEE_TECH_LIST, TECH_GROUPS } from '../data/agencyData';
import { KineticHeading } from './KineticHeading';

export const TechShowcase: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const visibleGroups =
    activeCategory === 'ALL'
      ? TECH_GROUPS
      : TECH_GROUPS.filter((g) => g.category === activeCategory);

  return (
    <section
      id="platforms"
      aria-labelledby="platforms-heading"
      className="overflow-hidden border-y border-[#0a0a0d]/12 bg-[#ffffff] py-16 sm:py-24"
    >
      <div className="agency-container">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <p className="text-eyebrow">06 · Technology Stack &amp; Creative Tools</p>
            <KineticHeading
              id="platforms-heading"
              className="font-display text-[clamp(1.85rem,3.5vw,3.15rem)] font-bold leading-[1.08] tracking-tight text-[#0a0a0d]"
              segments={[
                { text: 'Modern frameworks, no-code platforms, automation engines, and' },
                { text: 'AI video suites.', editorial: true, underline: true },
              ]}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('ALL')}
              className={`min-h-[38px] rounded-sm px-3 font-mono text-[11px] uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors ${
                activeCategory === 'ALL'
                  ? 'bg-[#0a0a0d] font-semibold text-[#ffffff]'
                  : 'border border-[#0a0a0d]/18 bg-[#f5f4ef] text-[#434753] hover:border-[#0047ff] hover:text-[#0047ff]'
              }`}
            >
              All Tools
            </button>
            {TECH_GROUPS.map((group) => (
              <button
                key={group.category}
                type="button"
                onClick={() => setActiveCategory(group.category)}
                className={`min-h-[38px] rounded-sm px-3 font-mono text-[11px] uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors ${
                  activeCategory === group.category
                    ? 'bg-[#0a0a0d] font-semibold text-[#ffffff]'
                    : 'border border-[#0a0a0d]/18 bg-[#f5f4ef] text-[#434753] hover:border-[#0047ff] hover:text-[#0047ff]'
                }`}
              >
                {group.category.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="rounded-lg border border-[#0a0a0d]/14 bg-[#f5f4ef] p-6"
            >
              <p className="mb-5 border-b border-[#0a0a0d]/12 pb-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0047ff]">
                {group.category}
              </p>
              <div className="grid grid-cols-2 gap-3">
                {group.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="group rounded-sm border border-[#0a0a0d]/12 bg-[#ffffff] p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0047ff]"
                  >
                    <div className="font-display text-sm font-semibold text-[#0a0a0d] transition-colors group-hover:text-[#0047ff]">
                      {tech.name}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-[#686d7b]">
                      {tech.role}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="marquee-pause-hover mt-14 space-y-3 border-t border-[#0a0a0d]/12 pt-10">
        <div className="flex overflow-hidden">
          <div className="flex shrink-0 items-center gap-4 animate-marquee-left">
            {[...MARQUEE_TECH_LIST, ...MARQUEE_TECH_LIST].map((name, idx) => (
              <span
                key={`row1-${name}-${idx}`}
                className="inline-flex items-center gap-4 whitespace-nowrap font-display text-xl font-bold tracking-tight text-[#0a0a0d]/85 transition-colors hover:text-[#0047ff] sm:text-2xl"
              >
                <span>{name}</span>
                <span aria-hidden="true" className="text-sm text-[#0047ff]">
                  ·
                </span>
              </span>
            ))}
          </div>
        </div>

        <div className="flex overflow-hidden">
          <div className="flex shrink-0 items-center gap-4 animate-marquee-right">
            {[...MARQUEE_TECH_LIST.slice().reverse(), ...MARQUEE_TECH_LIST.slice().reverse()].map(
              (name, idx) => (
                <span
                  key={`row2-${name}-${idx}`}
                  className="inline-flex items-center gap-4 whitespace-nowrap font-mono text-xs uppercase tracking-[0.2em] text-[#686d7b] transition-colors hover:text-[#0a0a0d]"
                >
                  <span>{name}</span>
                  <span aria-hidden="true" className="text-[#0a0a0d]/25">
                    /
                  </span>
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
