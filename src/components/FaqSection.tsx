import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { FAQ_DATA } from '../data/agencyData';
import { KineticHeading } from './KineticHeading';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-pad hairline-t bg-[#f5f4ef]"
    >
      <div className="agency-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-eyebrow">10 · Frequently Asked Questions</p>
            <KineticHeading
              id="faq-heading"
              className="font-display text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-tight text-[#0a0a0d]"
              segments={[
                { text: 'Clear answers on scope, timing, and' },
                { text: 'working together.', editorial: true, underline: true },
              ]}
            />
            <p className="text-sm leading-relaxed text-[#434753]">
              Everything you need to know before kicking off a solo specialist sprint or a full
              Pixel Agency build.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#0a0a0d]/14 border-y border-[#0a0a0d]/14 bg-[#ffffff] px-6 sm:px-8 rounded-lg border-x">
            {FAQ_DATA.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="py-1">
                  <button
                    type="button"
                    onClick={() => toggle(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="group flex min-h-[64px] w-full items-center justify-between gap-6 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047ff]"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-[#686d7b] tabular-nums group-hover:text-[#0047ff]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-base font-semibold text-[#0a0a0d] transition-colors group-hover:text-[#0047ff] sm:text-lg">
                        {item.question}
                      </span>
                    </div>
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border transition-all duration-300 ${
                        isOpen
                          ? 'rotate-45 border-[#0047ff] bg-[#0047ff] text-[#ffffff]'
                          : 'border-[#0a0a0d]/25 text-[#0a0a0d] group-hover:border-[#0047ff] group-hover:text-[#0047ff]'
                      }`}
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pl-9 pr-4 text-sm leading-relaxed text-[#434753] sm:text-[15px]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
