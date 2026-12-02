import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Menu, X } from 'lucide-react';
import { FIVERR_URL, STUDIO_EMAIL } from '../data/agencyData';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onOpenBooking?: () => void;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Home', desc: 'Overview & creative direction' },
  { id: 'work', label: 'Work', desc: 'Eight demonstration case studies' },
  { id: 'services', label: 'Services', desc: 'Nine integrated studio disciplines' },
  { id: 'about', label: 'About', desc: 'Philosophy, approach & remote model' },
  { id: 'process', label: 'Process', desc: 'Discover, design & launch framework' },
  { id: 'faq', label: 'FAQ', desc: 'Scope, timelines & engagement answers' },
  { id: 'contact', label: 'Contact', desc: 'Start a brief or book a discovery call' },
];

export const Header: React.FC<HeaderProps> = ({ onOpenBooking }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (menuOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setMenuOpen(false);
      };
      window.addEventListener('keydown', onKeyDown);
      return () => {
        document.body.style.overflow = prevOverflow;
        window.removeEventListener('keydown', onKeyDown);
      };
    }
  }, [menuOpen]);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#0a0a0d]/14 bg-[#ffffff]/92 backdrop-blur-xl shadow-[0_4px_24px_rgba(10,10,13,0.05)]'
            : 'border-b border-[#0a0a0d]/8 bg-[#ffffff]/75 backdrop-blur-md'
        }`}
      >
        <div className="agency-container flex h-[76px] items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
            className="group inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0047ff]"
            aria-label="PIXEL AGENCY Home"
          >
            <BrandMark size="md" tone="dark-ink" />
          </a>

          {/* Zone 2: Horizontal navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`group relative py-2 text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-[#0a0a0d] font-semibold'
                      : 'text-[#434753] hover:text-[#0047ff]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#0047ff] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA + Mobile/Directory Menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="hidden sm:inline-flex min-h-[40px] items-center gap-2 rounded-sm bg-[#0a0a0d] px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#ffffff] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#0047ff]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-sm border border-[#0a0a0d]/25 bg-[#ffffff] px-3 text-xs font-medium uppercase tracking-wider text-[#0a0a0d] whitespace-nowrap shrink-0 transition-colors hover:border-[#0047ff] hover:text-[#0047ff] lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span>Menu</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open full directory menu"
              aria-expanded={menuOpen}
              className="hidden lg:inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-sm border border-[#0a0a0d]/20 bg-[#ffffff] text-[#0a0a0d] transition-colors hover:border-[#0047ff] hover:text-[#0047ff]"
              title="Full Menu"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Animated Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation directory"
            className="fixed inset-0 z-[70] flex flex-col justify-between overflow-y-auto bg-[#ffffff] text-[#0a0a0d]"
          >
            <div className="agency-container flex h-[76px] items-center justify-between border-b border-[#0a0a0d]/14">
              <BrandMark size="md" tone="dark-ink" />
              <div className="flex items-center gap-4">
                <span className="hidden sm:inline text-xs font-mono tracking-wider text-[#0047ff]">
                  Accepting Q1/Q2 2026 Projects · Worldwide Remote
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#0a0a0d]/25 px-4 text-xs font-mono uppercase tracking-wider text-[#0a0a0d] hover:border-[#0047ff] hover:text-[#0047ff]"
                >
                  <span>Close</span>
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="agency-container grid flex-1 grid-cols-1 gap-12 py-10 lg:grid-cols-12 lg:py-14">
              <nav className="lg:col-span-7" aria-label="Full directory navigation">
                <ul className="divide-y divide-[#0a0a0d]/12">
                  {NAV_ITEMS.map((item, idx) => (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.04 * idx,
                        duration: 0.35,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.id);
                        }}
                        className="group flex min-h-[60px] items-center justify-between gap-4 py-3 transition-colors"
                      >
                        <div className="flex items-baseline gap-5">
                          <span className="font-mono text-xs tracking-widest text-[#686d7b] group-hover:text-[#0047ff]">
                            0{idx + 1}
                          </span>
                          <span className="font-display text-[clamp(1.65rem,3.6vw,3rem)] font-bold tracking-tight text-[#0a0a0d] transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[#0047ff]">
                            {item.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="hidden sm:inline text-xs text-[#434753] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                            {item.desc}
                          </span>
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#0a0a0d]/20 text-[#0a0a0d] transition-all group-hover:border-[#0047ff] group-hover:bg-[#0047ff] group-hover:text-[#ffffff]">
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </div>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="lg:col-span-5 flex flex-col justify-between gap-8 lg:border-l lg:border-[#0a0a0d]/14 lg:pl-10">
                <div className="space-y-8">
                  <div className="space-y-2">
                    <p className="text-eyebrow">Direct Studio Desk</p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${STUDIO_EMAIL}`}
                        className="font-display text-lg sm:text-xl font-semibold break-all text-[#0a0a0d] underline decoration-[#0a0a0d]/30 underline-offset-4 hover:text-[#0047ff] hover:decoration-[#0047ff]"
                      >
                        {STUDIO_EMAIL}
                      </a>
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border border-[#0a0a0d]/25 px-3 text-xs font-mono uppercase tracking-wider text-[#434753] hover:border-[#0047ff] hover:text-[#0047ff]"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#0047ff]" />
                            <span className="text-[#0047ff]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-xs text-[#434753]">
                      Availability: Open for solo specialist sprints &amp; full team builds · Worldwide remote.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <p className="text-eyebrow">Start Immediately</p>
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => handleNavClick('contact')}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#0a0a0d] px-5 text-xs font-semibold uppercase tracking-wider text-[#ffffff] hover:bg-[#0047ff]"
                      >
                        <span>Start a Project</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMenuOpen(false);
                          if (onOpenBooking) {
                            onOpenBooking();
                          } else {
                            handleNavClick('contact');
                          }
                        }}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#0a0a0d]/30 px-4 text-xs font-medium text-[#0a0a0d] hover:border-[#0047ff] hover:text-[#0047ff]"
                      >
                        <span>Book Discovery Call</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 border-t border-[#0a0a0d]/12 pt-6">
                  <p className="text-eyebrow">Channels &amp; Marketplaces</p>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#434753]">
                    <a href={FIVERR_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#0047ff]">
                      Fiverr ↗
                    </a>
                    <a href="https://www.upwork.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#0047ff]">
                      Upwork ↗
                    </a>
                    <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#0047ff]">
                      LinkedIn ↗
                    </a>
                    <a href="https://www.behance.net" target="_blank" rel="noopener noreferrer" className="hover:text-[#0047ff]">
                      Behance ↗
                    </a>
                    <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#0047ff]">
                      Dribbble ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
