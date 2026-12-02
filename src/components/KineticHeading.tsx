import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export interface HeadingSegment {
  text: string;
  editorial?: boolean;
  accent?: boolean;
  underline?: boolean;
}

interface KineticHeadingProps {
  id?: string;
  segments: HeadingSegment[];
  className?: string;
  theme?: 'light' | 'dark';
}

export const KineticHeading: React.FC<KineticHeadingProps> = ({
  id,
  segments,
  className = '',
  theme = 'light',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [rippleWave, setRippleWave] = useState(0);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !isVisible) return;

    const interval = window.setInterval(() => {
      setRippleWave((prev) => prev + 1);
    }, 5600);

    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, isVisible]);

  const hoverColor = theme === 'dark' ? '#66a3ff' : '#0047ff';
  const accentTextClass = theme === 'dark' ? 'text-[#4d88ff]' : 'text-[#0047ff]';
  const underlineClass = theme === 'dark' ? 'bg-[#4d88ff]' : 'bg-[#0047ff]';

  let wordCounter = 0;

  return (
    <h2
      ref={headingRef}
      id={id}
      onMouseEnter={() => {
        if (!prefersReducedMotion) {
          setRippleWave((prev) => prev + 1);
        }
      }}
      className={className}
    >
      <span className="flex flex-wrap items-baseline gap-x-[0.26em]">
        {segments.map((segment, segIdx) => {
          const words = segment.text.trim().split(/\s+/).filter(Boolean);
          const isAccent = Boolean(segment.accent || segment.editorial);
          const spanClass = [
            segment.editorial ? 'font-serif-editorial italic font-semibold' : '',
            isAccent ? accentTextClass : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <span
              key={`${segIdx}-${segment.text}`}
              className={`relative inline-flex flex-wrap items-baseline gap-x-[0.26em] ${spanClass}`}
            >
              {words.map((word) => {
                const idx = wordCounter++;
                return (
                  <span
                    key={`${segIdx}-${idx}-${word}`}
                    className="inline-block overflow-hidden py-0.5 pr-[0.04em]"
                  >
                    <motion.span
                      className="inline-block cursor-default will-change-transform"
                      initial={
                        prefersReducedMotion
                          ? false
                          : { y: '115%', opacity: 0, rotate: 2 }
                      }
                      whileInView={{ y: '0%', opacity: 1, rotate: 0 }}
                      viewport={{ once: true, amount: 0.08 }}
                      transition={{
                        duration: 0.62,
                        delay: Math.min(idx * 0.045, 0.42),
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={
                        prefersReducedMotion
                          ? undefined
                          : {
                              y: -5,
                              color: hoverColor,
                              transition: { type: 'spring', stiffness: 420, damping: 20 },
                            }
                      }
                    >
                      <motion.span
                        key={`wave-${idx}-${rippleWave}`}
                        className="inline-block"
                        animate={
                          rippleWave > 0 && !prefersReducedMotion
                            ? { y: [0, -5, 0] }
                            : undefined
                        }
                        transition={{
                          duration: 0.5,
                          delay: Math.min(idx * 0.04, 0.48),
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        {word}
                      </motion.span>
                    </motion.span>
                  </span>
                );
              })}

              {segment.underline && !prefersReducedMotion && (
                <motion.span
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-0 left-0 right-0 h-[2.5px] origin-left ${underlineClass}`}
                  initial={{ scaleX: 0 }}
                  animate={
                    isVisible
                      ? { scaleX: [0, 1, 0.55, 1] }
                      : { scaleX: 0 }
                  }
                  transition={{
                    duration: 4.4,
                    repeat: Infinity,
                    repeatDelay: 1.4,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                />
              )}
            </span>
          );
        })}
      </span>
    </h2>
  );
};
