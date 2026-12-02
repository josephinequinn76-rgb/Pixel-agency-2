import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Check } from 'lucide-react';
import { PROCESS_STAGES } from '../data/agencyData';
import { KineticHeading } from './KineticHeading';

export const ProcessSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      ref={containerRef}
      aria-labelledby="process-heading"
      className="relative overflow-hidden section-pad hairline-t bg-[#f5f4ef]"
    >
      <div className="agency-container">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <p className="text-eyebrow">08 · Work Process</p>
            <KineticHeading
              id="process-heading"
              className="font-display text-[clamp(2rem,4vw,3.6rem)] font-bold leading-[1.06] tracking-tight text-[#0a0a0d] [text-wrap:balance]"
              segments={[
                { text: 'A disciplined three-stage rhythm from' },
                { text: 'brief to launch.', editorial: true, underline: true },
              ]}
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#434753]">
            Clear milestones, regular staging previews, and zero ambiguity at every phase of
            execution.
          </p>
        </div>

        {/* Connected Animated Timeline Bar (Desktop) */}
        <div className="relative mb-10 hidden lg:block">
          <div className="h-px w-full bg-[#0a0a0d]/18" />
          <motion.div
            style={{ scaleX: lineScaleX }}
            className="absolute inset-y-0 left-0 h-[2px] w-full origin-left bg-[#0047ff]"
          />
          <div className="mt-3 grid grid-cols-3">
            {PROCESS_STAGES.map((stage) => (
              <div key={stage.number} className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#0047ff]" />
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#434753]">
                  Stage {stage.number}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
          {PROCESS_STAGES.map((stage, idx) => (
            <motion.article
              key={stage.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-lg border border-[#0a0a0d]/16 bg-[#ffffff] p-7 sm:p-8"
            >
              <div>
                <div className="mb-6 flex items-baseline justify-between border-b border-[#0a0a0d]/12 pb-4">
                  <span className="font-display text-4xl font-extrabold text-[#0047ff] tabular-nums">
                    {stage.number}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#686d7b]">
                    {stage.subtitle}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#0a0a0d]">
                  {stage.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#434753]">{stage.summary}</p>
              </div>

              <ul className="mt-7 space-y-2.5 border-t border-[#0a0a0d]/12 pt-5">
                {stage.checkpoints.map((cp) => (
                  <li
                    key={cp}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#0a0a0d]"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0047ff]"
                      aria-hidden="true"
                    />
                    <span>{cp}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
