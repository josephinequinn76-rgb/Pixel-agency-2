import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Film } from 'lucide-react';
import {
  AI_VIDEO_DRIVE_URL,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/agencyData';
import { KineticHeading } from './KineticHeading';
import { ProjectDetailModal, ProjectVisualArtboard } from './ProjectDetailModal';

interface PortfolioSectionProps {
  onStartProjectFromWork: (project: PortfolioProject) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onStartProjectFromWork,
}) => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('ALL');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'ALL') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter(
      (p) =>
        p.category === activeCategory ||
        p.secondaryCategories.includes(activeCategory)
    );
  }, [activeCategory]);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#work/')) {
        const slug = hash.replace('#work/', '').trim();
        const found = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
        if (found) setSelectedProject(found);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openProject = (project: PortfolioProject) => {
    setSelectedProject(project);
    window.history.replaceState(null, '', `#work/${project.slug}`);
  };

  const closeProject = () => {
    setSelectedProject(null);
    window.history.replaceState(null, '', '#work');
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative overflow-x-clip section-pad hairline-t bg-[#ffffff]"
    >
      <div className="agency-container">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <p className="text-eyebrow">03 · Selected Work &amp; Demonstration Concepts</p>
            <KineticHeading
              id="work-heading"
              className="font-display text-[clamp(2rem,4vw,3.6rem)] font-bold leading-[1.06] tracking-tight text-[#0a0a0d] [text-wrap:balance]"
              segments={[
                { text: 'Image-led digital products, brand worlds, and' },
                { text: 'AI-directed', editorial: true, underline: true },
                { text: 'video reels.' },
              ]}
            />
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <p className="max-w-md text-xs font-mono leading-relaxed text-[#686d7b] lg:text-right">
              Curated demonstration concepts illustrating Pixel Agency&apos;s design, development,
              automation, and motion standards.
            </p>
            <a
              href={AI_VIDEO_DRIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#0047ff] bg-[#0047ff]/6 px-4 text-xs font-mono font-semibold uppercase tracking-wider text-[#0047ff] transition-colors hover:bg-[#0047ff] hover:text-[#ffffff]"
            >
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              <span>AI Video Drive Archive</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter portfolio by category"
          className="mb-12 flex flex-wrap items-center gap-2 border-b border-[#0a0a0d]/14 pb-5"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] rounded-sm px-3.5 py-2 font-mono text-xs uppercase tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#0a0a0d] font-semibold text-[#ffffff]'
                    : 'border border-[#0a0a0d]/16 bg-[#f5f4ef] text-[#434753] hover:border-[#0047ff] hover:text-[#0047ff]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Asymmetric Portfolio Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const spanClass =
                activeCategory === 'ALL' && project.featuredSpan === 'wide'
                  ? 'lg:col-span-7'
                  : activeCategory === 'ALL'
                    ? 'lg:col-span-5'
                    : 'lg:col-span-6';

              const hasDriveLink = Boolean(project.externalDriveUrl);
              const isPrimaryAiVideo = project.category === 'AI VIDEO';

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group flex flex-col justify-between overflow-hidden rounded-lg border border-[#0a0a0d]/16 bg-[#ffffff] transition-all duration-300 hover:border-[#0047ff] hover:shadow-[8px_8px_0px_0px_rgba(0,71,255,0.08)] ${spanClass}`}
                >
                  {/* Visual / Media Area — AI Video cards direct straight to Google Drive */}
                  {isPrimaryAiVideo && project.externalDriveUrl ? (
                    <a
                      href={project.externalDriveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} AI Video portfolio in Google Drive`}
                      className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0a0d] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0047ff]"
                    >
                      <ProjectVisualArtboard project={project} />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0d]/70 via-transparent to-transparent"
                      />
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-sm bg-[#0047ff] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#ffffff]">
                        <Film className="h-3 w-3" aria-hidden="true" />
                        <span>Google Drive Video Reel ↗</span>
                      </span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      aria-label={`Inspect ${project.title} project details`}
                      className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0a0d] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0047ff]"
                    >
                      <ProjectVisualArtboard project={project} />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0d]/50 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-35"
                      />
                      <span className="absolute right-4 top-4 inline-flex items-center rounded-sm bg-[#ffffff]/92 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[#0a0a0d]">
                        Demonstration Concept
                      </span>
                    </button>
                  )}

                  {/* Card Details */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#686d7b]">
                        <span className="font-semibold text-[#0047ff] tabular-nums">
                          {project.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#0a0a0d]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.year}</span>
                        {hasDriveLink && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#0047ff]">Drive Portfolio</span>
                          </>
                        )}
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0a0a0d] transition-transform duration-300 group-hover:translate-x-1">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#434753]">
                        {project.overview}
                      </p>

                      <p className="mt-4 font-mono text-[11px] text-[#686d7b]">
                        {project.stack.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#0a0a0d]/12 pt-4">
                      {isPrimaryAiVideo && project.externalDriveUrl ? (
                        <a
                          href={project.externalDriveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-[#0047ff] hover:underline"
                        >
                          <span>Watch AI Video Portfolio on Drive</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openProject(project)}
                          className="inline-flex min-h-[40px] items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-[#0a0a0d] transition-colors hover:text-[#0047ff]"
                        >
                          <span>View Project</span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      )}

                      {hasDriveLink && !isPrimaryAiVideo ? (
                        <a
                          href={project.externalDriveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#0047ff] hover:underline"
                        >
                          <span>Drive Reel</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : isPrimaryAiVideo ? (
                        <button
                          type="button"
                          onClick={() => openProject(project)}
                          className="font-mono text-[11px] text-[#434753] underline underline-offset-4 hover:text-[#0a0a0d]"
                        >
                          Case Notes
                        </button>
                      ) : (
                        <span className="font-mono text-[11px] text-[#686d7b]">
                          {project.deliverables.length} Deliverables
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        allProjects={PORTFOLIO_PROJECTS}
        onClose={closeProject}
        onSelectProject={openProject}
        onStartSimilar={(proj) => {
          closeProject();
          onStartProjectFromWork(proj);
        }}
      />
    </section>
  );
};
