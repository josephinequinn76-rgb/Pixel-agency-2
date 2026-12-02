import React from 'react';
import { ArrowUp, ArrowUpRight, Calendar } from 'lucide-react';
import { AI_VIDEO_DRIVE_URL, FIVERR_URL, SERVICES_DATA, STUDIO_EMAIL } from '../data/agencyData';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onOpenBooking?: () => void;
}

const SITE_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Hiring Options', href: '#hiring' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#0a0a0d] bg-[#0a0a0d] text-[#ffffff]">
      {/* Pre-Footer Marquee Callout */}
      <div className="border-b border-[#ffffff]/12 py-4 overflow-hidden">
        <div className="flex shrink-0 items-center gap-8 animate-marquee-left whitespace-nowrap">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-8 font-mono text-xs uppercase tracking-[0.2em] text-[#c5c9d4]"
            >
              <span>Let&apos;s talk</span>
              <span className="text-[#4d88ff]">·</span>
              <span>Let&apos;s build</span>
              <span className="text-[#4d88ff]">·</span>
              <span>Let&apos;s grow</span>
              <span className="text-[#4d88ff]">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="agency-container py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <BrandMark size="lg" tone="light-ink" />
            <p className="max-w-sm text-sm leading-relaxed text-[#c5c9d4]">
              PIXEL AGENCY combines creative design, modern web and mobile engineering, intelligent
              AI automation, and cinematic motion to move ambitious brands forward worldwide.
            </p>
            <p className="font-mono text-xs text-[#9ba0ad]">
              Web · Mobile Apps · UI/UX · Branding · AI Automation · 2D/3D &amp; Video
            </p>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#9ba0ad]">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm text-[#c5c9d4]">
              {SITE_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#80a6ff]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#9ba0ad]">
              Services
            </p>
            <ul className="space-y-2 text-sm text-[#c5c9d4]">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#80a6ff]"
                  >
                    <span className="font-mono text-[11px] text-[#80a6ff]">
                      {service.number}
                    </span>
                    <span>{service.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#9ba0ad]">
                Reach Out &amp; Booking
              </p>
              <div className="space-y-3 text-sm">
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="block break-all font-medium text-[#ffffff] hover:text-[#80a6ff]"
                >
                  {STUDIO_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center gap-1.5 text-left text-[#80a6ff] hover:underline"
                >
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Book a 30-minute call</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <a
                  href={AI_VIDEO_DRIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[#c5c9d4] hover:text-[#ffffff]"
                >
                  AI Video Drive Portfolio ↗
                </a>
              </div>

              <div className="pt-2 space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#9ba0ad]">
                  Marketplaces &amp; Social
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#c5c9d4]">
                  <a href={FIVERR_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#80a6ff]">
                    Fiverr ↗
                  </a>
                  <a href="https://www.upwork.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#80a6ff]">
                    Upwork ↗
                  </a>
                  <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#80a6ff]">
                    LinkedIn ↗
                  </a>
                  <a href="https://www.behance.net" target="_blank" rel="noopener noreferrer" className="hover:text-[#80a6ff]">
                    Behance ↗
                  </a>
                  <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#80a6ff]">
                    Dribbble ↗
                  </a>
                  <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#80a6ff]">
                    X / Twitter ↗
                  </a>
                </div>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-[#ffffff]/25 bg-[#121319] px-4 font-mono text-xs uppercase tracking-wider text-[#ffffff] transition-colors hover:border-[#0047ff] hover:bg-[#0047ff]"
              >
                <span>Back to top</span>
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Oversized Typographic PIXEL AGENCY Footer Treatment */}
      <div className="border-t border-[#ffffff]/12 py-6 overflow-hidden bg-[#0a0a0d]">
        <div className="flex shrink-0 items-center gap-12 animate-marquee-left whitespace-nowrap select-none">
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className="font-display text-[clamp(3.2rem,9vw,7.5rem)] font-extrabold leading-none tracking-[-0.04em] text-[#ffffff]"
            >
              PIXEL <span className="font-serif-editorial italic font-semibold text-[#4d88ff]">AGENCY</span>
            </span>
          ))}
        </div>
      </div>

      <div className="border-t border-[#ffffff]/12 py-5">
        <div className="agency-container flex flex-col gap-2 text-xs text-[#9ba0ad] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} PIXEL AGENCY. All rights reserved.</p>
          <p className="font-mono">Fully remote · Serving ambitious brands worldwide</p>
        </div>
      </div>
    </footer>
  );
};
