import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ExternalLink, X } from 'lucide-react';
import type { PortfolioProject } from '../data/agencyData';

interface ProjectDetailModalProps {
  project: PortfolioProject | null;
  allProjects: PortfolioProject[];
  onClose: () => void;
  onSelectProject: (project: PortfolioProject) => void;
  onStartSimilar: (project: PortfolioProject) => void;
}

export const ProjectVisualArtboard: React.FC<{
  project: PortfolioProject;
  large?: boolean;
}> = ({ project, large = false }) => {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} — ${project.category} demonstration concept showcase`}
        referrerPolicy="no-referrer"
        loading={large ? 'eager' : 'lazy'}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
    );
  }

  switch (project.visualVariant) {
    case 'lumen':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0a0a0d] p-6 sm:p-8 text-[#ffffff]">
          <div className="flex items-center justify-between border-b border-[#ffffff]/15 pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9ba0ad]">
            <span>LUMEN ARCHITECTURAL</span>
            <span className="text-[#80a6ff]">Index 02</span>
          </div>
          <div className="my-auto grid grid-cols-12 items-center gap-4 py-4">
            <div className="col-span-7 space-y-2">
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#ffffff]">
                Sculpting Light in Space.
              </div>
              <div className="h-1 w-20 bg-[#0047ff]" />
            </div>
            <div className="col-span-5 flex justify-end">
              <div className="h-24 w-24 rounded-full border border-[#0047ff] bg-[radial-gradient(circle,rgba(0,71,255,0.55),transparent_70%)]" />
            </div>
          </div>
          <div className="flex justify-between font-mono text-[10px] text-[#9ba0ad]">
            <span>Webflow CMS</span>
            <span>GSAP Choreography</span>
          </div>
        </div>
      );
    case 'nexus':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#f5f4ef] p-6 sm:p-8 text-[#0a0a0d]">
          <div className="flex items-center justify-between font-mono text-[11px] text-[#434753]">
            <span className="font-semibold text-[#0047ff]">NEXUS PIPELINE ORCHESTRATOR</span>
            <span>Nodes Active: 14</span>
          </div>
          <div className="my-auto grid grid-cols-3 gap-3 py-4">
            {[
              { label: 'Webhook Ingest', state: 'Verified' },
              { label: 'AI Classifier', state: 'Routing' },
              { label: 'CRM Sync', state: 'Synced' },
            ].map((node, idx) => (
              <div
                key={node.label}
                className={`rounded-md border p-3.5 ${
                  idx === 1
                    ? 'border-[#0047ff] bg-[#0047ff] text-[#ffffff]'
                    : 'border-[#0a0a0d]/15 bg-[#ffffff] text-[#0a0a0d]'
                }`}
              >
                <div
                  className={`font-mono text-[10px] ${
                    idx === 1 ? 'text-[#ffffff]/75' : 'text-[#686d7b]'
                  }`}
                >
                  0{idx + 1}
                </div>
                <div className="mt-1.5 text-xs font-semibold">{node.label}</div>
                <div
                  className={`mt-2 font-mono text-[10px] ${
                    idx === 1 ? 'text-[#ffffff]' : 'text-[#0047ff]'
                  }`}
                >
                  {node.state}
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-[#0a0a0d]/12 pt-3 font-mono text-[10px] text-[#686d7b]">
            <span>n8n · Make · TypeScript</span>
            <span>Zero Manual Triage</span>
          </div>
        </div>
      );
    case 'motion':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0a0a0d] p-6 sm:p-8 text-[#ffffff]">
          <div className="flex items-center justify-between font-mono text-[11px] text-[#9ba0ad]">
            <span>2D / 3D KINETIC SYSTEM</span>
            <span className="text-[#80a6ff]">60 FPS · Drive Reel</span>
          </div>
          <div className="relative my-auto flex items-center justify-center py-6">
            <div className="grid grid-cols-3 gap-2.5 rotate-[-8deg] transition-transform duration-500 group-hover:rotate-0">
              <div className="h-12 w-12 rounded-sm border border-[#ffffff]/25 bg-[#171922]" />
              <div className="h-12 w-12 rounded-sm bg-[#0047ff]" />
              <div className="h-12 w-12 rounded-sm border border-[#80a6ff]/50 bg-[#0047ff]/25" />
              <div className="h-12 w-12 rounded-sm bg-[#ffffff]" />
              <div className="h-12 w-12 rounded-sm border border-[#ffffff]/25 bg-[#0a0a0d]" />
              <div className="h-12 w-12 rounded-sm border border-[#ffffff]/25 bg-[#171922]" />
            </div>
          </div>
          <div className="flex justify-between font-mono text-[10px] text-[#9ba0ad]">
            <span>After Effects</span>
            <span>Lottie Interactive</span>
          </div>
        </div>
      );
    default:
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#f5f4ef] p-6 sm:p-8 text-[#0a0a0d]">
          <div className="flex items-center justify-between border-b border-[#0a0a0d]/12 pb-3 font-mono text-[11px] text-[#434753]">
            <span>NORTHSTAR GLOBAL</span>
            <span className="font-semibold text-[#0047ff]">Enterprise System</span>
          </div>
          <div className="my-auto space-y-3 py-4">
            <div className="font-display text-2xl font-bold tracking-tight text-[#0a0a0d]">
              Unified Regional Web Architecture
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-sm border border-[#0a0a0d]/15 bg-[#ffffff] p-2.5 font-mono text-[10px] text-[#0a0a0d]">
                EMEA Hub
              </div>
              <div className="rounded-sm border border-[#0047ff] bg-[#0047ff] p-2.5 font-mono text-[10px] text-[#ffffff]">
                AMER Hub
              </div>
              <div className="rounded-sm border border-[#0a0a0d]/15 bg-[#ffffff] p-2.5 font-mono text-[10px] text-[#0a0a0d]">
                APAC Hub
              </div>
            </div>
          </div>
          <div className="flex justify-between font-mono text-[10px] text-[#686d7b]">
            <span>Next.js Multi-Region</span>
            <span>HubSpot CRM</span>
          </div>
        </div>
      );
  }
};

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  allProjects,
  onClose,
  onSelectProject,
  onStartSimilar,
}) => {
  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const idx = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = allProjects[(idx - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(idx + 1) % allProjects.length];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="fixed inset-0 z-[80] overflow-y-auto bg-[#ffffff] text-[#0a0a0d]"
      >
        <div className="agency-container py-6 sm:py-10">
          <div className="mb-8 flex items-center justify-between gap-4 border-b border-[#0a0a0d]/14 pb-5">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#434753]">
              <span className="font-semibold text-[#0047ff]">{project.number}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
              <span aria-hidden="true">·</span>
              <span>Demonstration Concept</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#0a0a0d]/25 px-4 text-xs font-mono uppercase tracking-wider text-[#0a0a0d] hover:border-[#0047ff] hover:text-[#0047ff]"
            >
              <span>Close</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-10"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h2
                  id="project-modal-title"
                  className="font-display text-[clamp(2.2rem,5vw,4.5rem)] font-bold leading-none tracking-tight text-[#0a0a0d]"
                >
                  {project.title}
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#434753] sm:text-lg">
                  {project.overview}
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
                {project.externalDriveUrl && (
                  <a
                    href={project.externalDriveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-[#0047ff] px-5 text-xs font-semibold uppercase tracking-[0.1em] text-[#ffffff] hover:bg-[#0035c7]"
                  >
                    <span>Open Google Drive Portfolio</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => onStartSimilar(project)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-[#0a0a0d] px-6 text-xs font-semibold uppercase tracking-[0.1em] text-[#ffffff] hover:bg-[#0047ff]"
                >
                  <span>Build Similar Solution</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="group aspect-[16/9] max-h-[540px] w-full overflow-hidden rounded-lg border border-[#0a0a0d]/20 bg-[#0a0a0d]">
              <ProjectVisualArtboard project={project} large />
            </div>

            <div className="grid grid-cols-1 gap-8 border-t border-[#0a0a0d]/14 pt-8 lg:grid-cols-12">
              <div className="lg:col-span-4 space-y-3">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0047ff]">
                  The Challenge
                </p>
                <p className="text-sm leading-relaxed text-[#434753]">{project.challenge}</p>
              </div>

              <div className="lg:col-span-4 space-y-3">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0047ff]">
                  Creative Solution
                </p>
                <p className="text-sm leading-relaxed text-[#434753]">{project.solution}</p>
              </div>

              <div className="lg:col-span-4 space-y-5">
                <div className="space-y-3">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0047ff]">
                    Deliverables
                  </p>
                  <ul className="space-y-2">
                    {project.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm text-[#0a0a0d]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0047ff]" aria-hidden="true" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 border-t border-[#0a0a0d]/12 pt-4">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#686d7b]">
                    Technology Stack
                  </p>
                  <p className="font-mono text-xs text-[#434753]">
                    {project.stack.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 border-t border-[#0a0a0d]/14 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex min-h-[44px] items-center gap-3 text-left text-sm text-[#434753] transition-colors hover:text-[#0047ff]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#686d7b]">
                    Previous Concept
                  </span>
                  <span className="font-display font-semibold text-[#0a0a0d]">
                    {prevProject.number} — {prevProject.title}
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex min-h-[44px] items-center justify-end gap-3 text-right text-sm text-[#434753] transition-colors hover:text-[#0047ff]"
              >
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#686d7b]">
                    Next Concept
                  </span>
                  <span className="font-display font-semibold text-[#0a0a0d]">
                    {nextProject.number} — {nextProject.title}
                  </span>
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
