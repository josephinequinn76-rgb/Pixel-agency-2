import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, Check, ExternalLink } from 'lucide-react';
import { AI_VIDEO_DRIVE_URL, SERVICES_DATA, type ServiceItem } from '../data/agencyData';
import { KineticHeading } from './KineticHeading';

interface ServicesSectionProps {
  onSelectServiceForContact: (serviceTitle: string) => void;
}

const ServiceMiniVisual: React.FC<{ type: ServiceItem['visualType'] }> = ({ type }) => {
  switch (type) {
    case 'web':
      return (
        <div className="relative h-24 w-full overflow-hidden rounded-md border border-[#0a0a0d]/15 bg-[#ffffff] p-3">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0047ff]" />
            <span className="h-1.5 w-8 rounded bg-[#0a0a0d]/25" />
            <span className="ml-auto h-1.5 w-10 rounded bg-[#0a0a0d]/12" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="col-span-2 h-11 rounded border border-[#0a0a0d]/12 bg-[#f5f4ef] p-2">
              <div className="h-2 w-3/4 rounded bg-[#0a0a0d]/70" />
              <div className="mt-1.5 h-1.5 w-1/2 rounded bg-[#0047ff]" />
            </div>
            <div className="h-11 rounded border border-[#0047ff]/40 bg-[#0047ff]/10" />
          </div>
        </div>
      );
    case 'nocode':
      return (
        <div className="relative flex h-24 w-full items-center justify-between gap-2 overflow-hidden rounded-md border border-[#0a0a0d]/15 bg-[#ffffff] p-3">
          {['Webflow', 'Shopify', 'CMS'].map((block, i) => (
            <div
              key={block}
              className={`flex h-full flex-1 flex-col justify-between rounded border p-2 transition-transform duration-300 group-hover:-translate-y-0.5 ${
                i === 1
                  ? 'border-[#0047ff] bg-[#0047ff] text-[#ffffff]'
                  : 'border-[#0a0a0d]/14 bg-[#f5f4ef] text-[#0a0a0d]'
              }`}
            >
              <span className="font-mono text-[9px] uppercase tracking-wider">
                {block}
              </span>
              <span
                className={`h-1.5 w-full rounded ${
                  i === 1 ? 'bg-[#ffffff]/45' : 'bg-[#0a0a0d]/18'
                }`}
              />
            </div>
          ))}
        </div>
      );
    case 'uiux':
      return (
        <div className="relative flex h-24 w-full items-center gap-3 overflow-hidden rounded-md border border-[#0a0a0d]/15 bg-[#ffffff] p-3">
          <div className="h-full w-1/3 rounded border border-dashed border-[#0a0a0d]/35 bg-[#f5f4ef] p-2">
            <div className="h-2 w-full rounded bg-[#0a0a0d]/25" />
            <div className="mt-2 h-6 w-full rounded border border-[#0a0a0d]/20" />
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-[#0a0a0d]/30 to-[#0047ff]" />
          <div className="h-full w-2/5 rounded border border-[#0047ff] bg-[#f5f4ef] p-2">
            <div className="h-2 w-2/3 rounded bg-[#0047ff]" />
            <div className="mt-2 grid grid-cols-2 gap-1">
              <div className="h-6 rounded bg-[#0a0a0d]/15" />
              <div className="h-6 rounded bg-[#0a0a0d]/15" />
            </div>
          </div>
        </div>
      );
    case 'branding':
      return (
        <div className="relative flex h-24 w-full items-center justify-between overflow-hidden rounded-md border border-[#0a0a0d]/15 bg-[#ffffff] px-4">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 grid-cols-2 gap-1 rounded border border-[#0a0a0d]/20 p-1.5">
              <span className="bg-[#0047ff]" />
              <span className="bg-[#0a0a0d]" />
              <span className="bg-[#0a0a0d]/35" />
              <span className="bg-[#0047ff]/35" />
            </div>
            <div>
              <div className="font-serif-editorial italic text-base font-semibold tracking-tight text-[#0a0a0d]">
                Aa Bb
              </div>
              <div className="font-mono text-[10px] text-[#686d7b]">Identity System</div>
            </div>
          </div>
          <div className="flex gap-1.5">
            <span className="h-6 w-6 rounded-sm bg-[#0a0a0d]" />
            <span className="h-6 w-6 rounded-sm bg-[#0047ff]" />
            <span className="h-6 w-6 rounded-sm border border-[#0a0a0d]/25 bg-[#f5f4ef]" />
          </div>
        </div>
      );
    case 'email':
      return (
        <div className="relative flex h-24 w-full flex-col justify-between overflow-hidden rounded-md border border-[#0a0a0d]/15 bg-[#ffffff] p-3">
          <div className="flex items-center justify-between font-mono text-[10px] text-[#434753]">
            <span>Trigger: Signup</span>
            <span className="font-semibold text-[#0047ff]">Flow Active</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex h-7 flex-1 items-center rounded border border-[#0a0a0d]/15 bg-[#f5f4ef] px-2 text-[10px] text-[#0a0a0d]">
              Welcome
            </div>
            <span className="text-[#0047ff]">→</span>
            <div className="flex h-7 flex-1 items-center rounded border border-[#0047ff] bg-[#0047ff]/10 px-2 text-[10px] font-semibold text-[#0047ff]">
              Nurture
            </div>
            <span className="text-[#0047ff]">→</span>
            <div className="flex h-7 flex-1 items-center rounded border border-[#0a0a0d]/15 bg-[#f5f4ef] px-2 text-[10px] text-[#0a0a0d]">
              Convert
            </div>
          </div>
        </div>
      );
    case 'aivideo':
      return (
        <div className="relative flex h-24 w-full items-center justify-between overflow-hidden rounded-md border border-[#0a0a0d] bg-[#0a0a0d] p-3.5 text-[#ffffff]">
          <div className="space-y-1">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#80a6ff]">
              Google Drive Reel · 4K
            </span>
            <div className="text-xs font-semibold text-[#ffffff]">AI Commercial Portfolio</div>
          </div>
          <div className="flex h-10 w-14 items-center justify-center rounded-sm border border-[#0047ff] bg-[#0047ff]">
            <div className="h-0 w-0 border-y-[6px] border-l-[10px] border-y-transparent border-l-[#ffffff]" />
          </div>
        </div>
      );
    case 'animation':
      return (
        <div className="relative flex h-24 w-full flex-col justify-between overflow-hidden rounded-md border border-[#0a0a0d]/15 bg-[#ffffff] p-3">
          <div className="flex items-center justify-between font-mono text-[10px] text-[#686d7b]">
            <span>00:00</span>
            <span>00:15</span>
            <span>00:30</span>
          </div>
          <div className="space-y-1.5">
            <div className="h-2.5 w-4/5 rounded-sm bg-[#0047ff] transition-all duration-500 group-hover:w-full" />
            <div className="ml-6 h-2.5 w-3/5 rounded-sm bg-[#0a0a0d]/70 transition-all duration-500 group-hover:ml-10" />
            <div className="h-2.5 w-2/3 rounded-sm bg-[#0a0a0d]/20" />
          </div>
        </div>
      );
    case 'automation':
      return (
        <div className="relative flex h-24 w-full items-center justify-between overflow-hidden rounded-md border border-[#0a0a0d]/15 bg-[#ffffff] px-4">
          <div className="flex h-9 w-9 items-center justify-center rounded border border-[#0a0a0d]/25 bg-[#f5f4ef] font-mono text-[10px] font-semibold text-[#0a0a0d]">
            API
          </div>
          <div className="h-px flex-1 border-t border-dashed border-[#0047ff]" />
          <div className="flex h-10 w-10 items-center justify-center rounded border border-[#0047ff] bg-[#0047ff] font-mono text-[10px] font-semibold text-[#ffffff]">
            AI
          </div>
          <div className="h-px flex-1 border-t border-dashed border-[#0047ff]" />
          <div className="flex h-9 w-9 items-center justify-center rounded border border-[#0a0a0d]/25 bg-[#f5f4ef] font-mono text-[10px] font-semibold text-[#0a0a0d]">
            CRM
          </div>
        </div>
      );
    case 'mobile':
      return (
        <div className="relative flex h-24 w-full items-end justify-center gap-3 overflow-hidden rounded-md border border-[#0a0a0d]/15 bg-[#ffffff] pt-3">
          <div className="h-20 w-16 rounded-t-lg border border-b-0 border-[#0a0a0d]/30 bg-[#f5f4ef] p-2">
            <div className="mx-auto h-1 w-5 rounded bg-[#0a0a0d]/25" />
            <div className="mt-2 h-6 rounded bg-[#0047ff]/20" />
            <div className="mt-1.5 h-3 rounded bg-[#0a0a0d]/12" />
          </div>
          <div className="h-16 w-16 rounded-t-lg border border-b-0 border-[#0047ff] bg-[#0a0a0d] p-2">
            <div className="mx-auto h-1 w-5 rounded bg-[#ffffff]/30" />
            <div className="mt-2 h-4 rounded bg-[#0047ff]" />
          </div>
        </div>
      );
  }
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForContact,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(SERVICES_DATA[0].id);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden section-pad hairline-t bg-[#f5f4ef]"
    >
      <div className="agency-container">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <p className="text-eyebrow">02 · Capabilities &amp; Disciplines</p>
            <KineticHeading
              id="services-heading"
              className="font-display text-[clamp(2rem,4vw,3.6rem)] font-bold leading-[1.06] tracking-tight text-[#0a0a0d] [text-wrap:balance]"
              segments={[
                { text: 'Everything ambitious brands need to' },
                { text: 'design, automate, and scale.', editorial: true, underline: true },
              ]}
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#434753]">
            Select any discipline to inspect deliverables, typical timelines, and technical stack—or
            combine multiple services into a unified build.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {SERVICES_DATA.map((service, index) => {
            const isExpanded = expandedId === service.id;
            const isAiVideo = service.id === 'ai-video-production';
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.55,
                  delay: (index % 3) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group flex flex-col justify-between rounded-lg border p-6 sm:p-7 transition-all duration-300 ${
                  isExpanded
                    ? 'border-[#0047ff] bg-[#ffffff] shadow-[8px_8px_0px_0px_rgba(0,71,255,0.1)]'
                    : 'border-[#0a0a0d]/14 bg-[#ffffff] hover:border-[#0a0a0d]/45'
                }`}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#0047ff] tabular-nums">
                      {service.number}
                    </span>
                    <span className="font-mono text-[11px] text-[#686d7b]">
                      {service.typicalTimeline}
                    </span>
                  </div>

                  <div className="mb-6 transition-transform duration-300 group-hover:scale-[1.01]">
                    <ServiceMiniVisual type={service.visualType} />
                  </div>

                  <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-[#0a0a0d]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#434753]">
                    {service.shortDesc}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-[#686d7b]">
                    {service.tags.map((tag, tIdx) => (
                      <React.Fragment key={tag}>
                        <span className="text-[#0a0a0d]/80">{tag}</span>
                        {tIdx < service.tags.length - 1 && (
                          <span aria-hidden="true" className="text-[#0a0a0d]/25">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-[#0a0a0d]/12 pt-4">
                  <button
                    type="button"
                    onClick={() => toggleExpand(service.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full min-h-[40px] items-center justify-between text-left text-xs font-mono uppercase tracking-[0.12em] text-[#0a0a0d] transition-colors hover:text-[#0047ff]"
                  >
                    <span>{isExpanded ? 'Hide Deliverables' : 'Inspect Deliverables'}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180 text-[#0047ff]' : 'text-[#434753]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isAiVideo && (
                    <a
                      href={AI_VIDEO_DRIVE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex min-h-[36px] items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0047ff] hover:underline"
                    >
                      <span>Open AI Video Drive Folder</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-4 pt-4">
                          <p className="text-xs leading-relaxed text-[#434753]">
                            {service.details}
                          </p>
                          <ul className="space-y-2">
                            {service.deliverables.map((del) => (
                              <li
                                key={del}
                                className="flex items-start gap-2.5 text-xs text-[#0a0a0d]"
                              >
                                <Check
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0047ff]"
                                  aria-hidden="true"
                                />
                                <span>{del}</span>
                              </li>
                            ))}
                          </ul>
                          <button
                            type="button"
                            onClick={() => onSelectServiceForContact(service.title)}
                            className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-sm bg-[#0a0a0d] px-4 text-xs font-semibold uppercase tracking-[0.1em] text-[#ffffff] transition-colors hover:bg-[#0047ff]"
                          >
                            <span>Start a Project</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
