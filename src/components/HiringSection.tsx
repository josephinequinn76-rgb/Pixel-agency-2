import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, UserCheck, Users } from 'lucide-react';
import { HIRING_MODES, SPECIALIST_ROLES } from '../data/agencyData';
import { KineticHeading } from './KineticHeading';
import { MagneticButton } from './MagneticButton';

interface HiringSectionProps {
  onSelectEngagementMode: (modeLabel: string) => void;
}

export const HiringSection: React.FC<HiringSectionProps> = ({
  onSelectEngagementMode,
}) => {
  const [mode, setMode] = useState<'solo' | 'team'>('solo');
  const [roleIndex, setRoleIndex] = useState(0);

  const activeConfig = HIRING_MODES[mode];
  const currentRole = SPECIALIST_ROLES[roleIndex];

  const prevRole = () => {
    setRoleIndex((prev) => (prev - 1 + SPECIALIST_ROLES.length) % SPECIALIST_ROLES.length);
  };

  const nextRole = () => {
    setRoleIndex((prev) => (prev + 1) % SPECIALIST_ROLES.length);
  };

  return (
    <section
      id="hiring"
      aria-labelledby="hiring-heading"
      className="relative overflow-hidden section-pad hairline-t bg-[#f5f4ef]"
    >
      <div className="agency-container">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <p className="text-eyebrow">04 · Engagement Models</p>
            <KineticHeading
              id="hiring-heading"
              className="font-display text-[clamp(2rem,4vw,3.6rem)] font-bold leading-[1.06] tracking-tight text-[#0a0a0d] [text-wrap:balance]"
              segments={[
                { text: 'Hire one dedicated expert or deploy a' },
                { text: 'full creative team.', editorial: true, underline: true },
              ]}
            />
          </div>

          <div
            role="tablist"
            aria-label="Engagement model selector"
            className="inline-flex rounded-md border border-[#0a0a0d]/16 bg-[#ffffff] p-1.5 self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'solo'}
              onClick={() => setMode('solo')}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-sm px-4 text-xs font-mono uppercase tracking-wider whitespace-nowrap shrink-0 transition-all duration-200 ${
                mode === 'solo'
                  ? 'bg-[#0a0a0d] font-semibold text-[#ffffff]'
                  : 'text-[#434753] hover:text-[#0047ff]'
              }`}
            >
              <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Hire One Expert</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'team'}
              onClick={() => setMode('team')}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-sm px-4 text-xs font-mono uppercase tracking-wider whitespace-nowrap shrink-0 transition-all duration-200 ${
                mode === 'team'
                  ? 'bg-[#0a0a0d] font-semibold text-[#ffffff]'
                  : 'text-[#434753] hover:text-[#0047ff]'
              }`}
            >
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Hire a Creative Team</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 flex flex-col justify-between rounded-lg border border-[#0a0a0d]/16 bg-[#ffffff] p-7 sm:p-10 shadow-[8px_8px_0px_0px_rgba(10,10,13,0.05)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeConfig.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col justify-between gap-8"
              >
                <div className="space-y-5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0047ff]">
                    {activeConfig.badge}
                  </p>

                  <h3 className="font-display text-[clamp(1.65rem,3vw,2.5rem)] font-bold leading-[1.12] tracking-tight text-[#0a0a0d]">
                    {activeConfig.headline}
                  </h3>

                  <p className="max-w-2xl text-base leading-relaxed text-[#434753]">
                    {activeConfig.description}
                  </p>

                  <ul className="grid grid-cols-1 gap-3.5 pt-2 sm:grid-cols-2">
                    {activeConfig.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0a0a0d]"
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-[#0047ff]"
                          aria-hidden="true"
                        />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-5 border-t border-[#0a0a0d]/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#686d7b]">
                      Ideal For
                    </p>
                    <p className="mt-1 text-xs text-[#434753]">{activeConfig.idealFor}</p>
                  </div>

                  <MagneticButton
                    variant="primary"
                    onClick={() => onSelectEngagementMode(activeConfig.title)}
                  >
                    <span>{activeConfig.cta}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </MagneticButton>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-lg border border-[#0a0a0d]/16 bg-[#ffffff] p-7 sm:p-9">
            <div className="flex items-center justify-between border-b border-[#0a0a0d]/12 pb-4">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0047ff]">
                  Specialist Capabilities
                </p>
                <p className="mt-0.5 font-mono text-xs text-[#686d7b]">
                  Role Showcase · {String(roleIndex + 1).padStart(2, '0')} /{' '}
                  {String(SPECIALIST_ROLES.length).padStart(2, '0')}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevRole}
                  aria-label="Previous specialist role"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#0a0a0d]/25 text-[#0a0a0d] transition-colors hover:border-[#0047ff] hover:text-[#0047ff]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={nextRole}
                  aria-label="Next specialist role"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#0a0a0d]/25 text-[#0a0a0d] transition-colors hover:border-[#0047ff] hover:text-[#0047ff]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="my-auto py-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentRole.id}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm bg-[#0a0a0d] font-display text-lg font-bold text-[#ffffff]">
                      0{roleIndex + 1}
                    </div>
                    <div>
                      <p className="font-mono text-[11px] text-[#434753]">
                        {currentRole.discipline}
                      </p>
                      <h4 className="font-display text-xl font-bold leading-tight text-[#0a0a0d]">
                        {currentRole.role}
                      </h4>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-[#434753]">{currentRole.focus}</p>

                  <div className="space-y-2 border-t border-[#0a0a0d]/12 pt-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#686d7b]">
                      Core Focus Areas
                    </p>
                    <p className="text-xs font-medium text-[#0a0a0d]">
                      {currentRole.capabilities.join(' · ')}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#686d7b]">
                      Primary Stack
                    </p>
                    <p className="font-mono text-xs font-semibold text-[#0047ff]">
                      {currentRole.tools.join(' · ')}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between border-t border-[#0a0a0d]/12 pt-4 text-xs text-[#434753]">
              <span>{currentRole.availability}</span>
              <div className="flex gap-1.5">
                {SPECIALIST_ROLES.map((r, i) => (
                  <button
                    key={r.id}
                    type="button"
                    aria-label={`View ${r.role}`}
                    onClick={() => setRoleIndex(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === roleIndex ? 'w-6 bg-[#0047ff]' : 'w-2 bg-[#0a0a0d]/20'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
