import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { InteractivePixelMatrix } from './InteractivePixelMatrix';
import { MagneticButton } from './MagneticButton';

const HEADLINE_WORD_ROWS = [
  ['WE', 'BUILD', 'DIGITAL'],
  ['EXPERIENCES', 'THAT', 'MOVE'],
];

const ROTATING_WORDS = ['FORWARD.', 'BEYOND.', 'HIGHER.', 'FASTER.'];

const SUPPORTING_PILLARS = [
  { label: 'creative design', markerIndex: 0 },
  { label: 'modern development', markerIndex: 1 },
  { label: 'intelligent automation', markerIndex: 2 },
  { label: 'cinematic content', markerIndex: 3 },
];

const CAPABILITY_MARKERS = [
  'Websites & Web Apps',
  'Mobile Apps & UI/UX',
  'AI Automation & Video',
  'Worldwide Remote Delivery',
];

export const Hero: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [activePillar, setActivePillar] = useState(0);
  const [rippleWave, setRippleWave] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const wordTimer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 3200);

    const pillarTimer = window.setInterval(() => {
      setActivePillar((prev) => (prev + 1) % SUPPORTING_PILLARS.length);
    }, 2400);

    const waveTimer = window.setInterval(() => {
      setRippleWave((prev) => prev + 1);
    }, 5200);

    return () => {
      window.clearInterval(wordTimer);
      window.clearInterval(pillarTimer);
      window.clearInterval(waveTimer);
    };
  }, [prefersReducedMotion]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  let runningWordIdx = 0;

  return (
    <section
      id="hero"
      aria-label="Hero"
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f5f4ef_100%)] pt-[calc(var(--header-height)+2rem)] pb-8 sm:pb-10"
    >
      {/* Crisp architectural blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(10,10,13,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,10,13,0.045) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_80%_22%,rgba(0,71,255,0.08),transparent_65%)]"
      />

      <div className="agency-container relative z-10 flex flex-1 flex-col justify-center">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Kinetic Editorial Headline & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Animated Eyebrow with sweeping kinetic bar */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6"
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono uppercase tracking-[0.16em] text-[#434753]">
                <motion.span
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: [0.78, 1, 0.78] }
                  }
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="font-semibold text-[#0047ff]"
                >
                  DIGITAL CREATIVE &amp; TECHNOLOGY AGENCY
                </motion.span>
                <span aria-hidden="true" className="text-[#0a0a0d]/30">
                  ·
                </span>
                <motion.span
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                >
                  Available for new projects
                </motion.span>
              </div>
              <motion.div
                aria-hidden="true"
                className="mt-2.5 h-[1.5px] w-36 origin-left bg-gradient-to-r from-[#0047ff] via-[#4d88ff] to-transparent"
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                animate={
                  prefersReducedMotion
                    ? { scaleX: 1 }
                    : { scaleX: [0, 1, 0.45, 1] }
                }
                transition={{ duration: 4.5, repeat: Infinity, repeatDelay: 1.5, ease: [0.16, 1, 0.3, 1] }}
              />
            </motion.div>

            {/* Kinetic Word-by-Word Display Headline */}
            <h1
              className="font-display text-[clamp(2.25rem,4.6vw,4.3rem)] font-extrabold leading-[1.03] tracking-[-0.035em] text-[#0a0a0d] [text-wrap:balance]"
              onMouseEnter={() => {
                if (!prefersReducedMotion) setRippleWave((w) => w + 1);
              }}
            >
              {HEADLINE_WORD_ROWS.map((row) => (
                <span key={row.join('-')} className="flex flex-wrap gap-x-[0.28em] pb-1">
                  {row.map((word) => {
                    const idx = runningWordIdx++;
                    return (
                      <span key={`${word}-${idx}`} className="inline-block overflow-hidden py-0.5">
                        <motion.span
                          className="inline-block cursor-default will-change-transform"
                          initial={
                            prefersReducedMotion
                              ? false
                              : { y: '115%', opacity: 0, rotate: 2.5 }
                          }
                          animate={{
                            y: '0%',
                            opacity: 1,
                            rotate: 0,
                          }}
                          transition={{
                            duration: 0.68,
                            delay: 0.08 + idx * 0.065,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          whileHover={
                            prefersReducedMotion
                              ? undefined
                              : {
                                  y: -6,
                                  color: '#0047ff',
                                  transition: { type: 'spring', stiffness: 420, damping: 20 },
                                }
                          }
                        >
                          <motion.span
                            key={`wave-${idx}-${rippleWave}`}
                            className="inline-block"
                            initial={
                              rippleWave > 0 && !prefersReducedMotion
                                ? { y: 0 }
                                : false
                            }
                            animate={
                              rippleWave > 0 && !prefersReducedMotion
                                ? { y: [0, -6, 0] }
                                : undefined
                            }
                            transition={{
                              duration: 0.55,
                              delay: idx * 0.055,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          >
                            {word}
                          </motion.span>
                        </motion.span>
                      </span>
                    );
                  })}
                </span>
              ))}

              {/* Final Line: BRANDS + Dynamic Kinetic Editorial Verb */}
              <span className="flex flex-wrap items-baseline gap-x-[0.28em] pb-1">
                <span className="inline-block overflow-hidden py-0.5">
                  <motion.span
                    className="inline-block cursor-default will-change-transform"
                    initial={
                      prefersReducedMotion
                        ? false
                        : { y: '115%', opacity: 0, rotate: 2.5 }
                    }
                    animate={{ y: '0%', opacity: 1, rotate: 0 }}
                    transition={{
                      duration: 0.68,
                      delay: 0.08 + 6 * 0.065,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : {
                            y: -6,
                            color: '#0047ff',
                            transition: { type: 'spring', stiffness: 420, damping: 20 },
                          }
                    }
                  >
                    <motion.span
                      key={`wave-brands-${rippleWave}`}
                      className="inline-block"
                      animate={
                        rippleWave > 0 && !prefersReducedMotion
                          ? { y: [0, -6, 0] }
                          : undefined
                      }
                      transition={{
                        duration: 0.55,
                        delay: 6 * 0.055,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      BRANDS
                    </motion.span>
                  </motion.span>
                </span>

                <span className="relative inline-block overflow-hidden py-0.5 pr-1">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROTATING_WORDS[wordIndex]}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { y: '90%', opacity: 0, skewY: 4 }
                      }
                      animate={{ y: '0%', opacity: 1, skewY: 0 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { y: '-90%', opacity: 0, skewY: -4 }
                      }
                      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                      className="inline-block font-serif-editorial italic font-semibold text-[#0047ff] will-change-transform"
                    >
                      {ROTATING_WORDS[wordIndex]}
                    </motion.span>
                  </AnimatePresence>

                  {/* Kinetic progress underline */}
                  {!prefersReducedMotion && (
                    <motion.span
                      key={`underline-${wordIndex}`}
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-1 h-[3px] origin-left bg-[#0047ff]"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 3.1, ease: 'linear' }}
                    />
                  )}
                </span>
              </span>
            </h1>

            {/* Supporting Copy with Kinetic Sequenced Pillar Highlights */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-2xl text-[clamp(1rem,1.22vw,1.16rem)] leading-relaxed text-[#434753]"
            >
              Pixel Agency combines{' '}
              {SUPPORTING_PILLARS.map((pillar, i) => {
                const isActive = activePillar === i;
                const separator =
                  i === 0 ? '' : i === SUPPORTING_PILLARS.length - 1 ? ', and ' : ', ';
                return (
                  <React.Fragment key={pillar.label}>
                    {separator}
                    <span
                      onMouseEnter={() => setActivePillar(i)}
                      className={`relative inline-block font-medium transition-colors duration-300 ${
                        isActive ? 'text-[#0a0a0d]' : 'text-[#434753]'
                      }`}
                    >
                      {pillar.label}
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-[#0047ff] transition-transform duration-500 ease-out ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </span>
                  </React.Fragment>
                );
              })}{' '}
              to help ambitious businesses stand out and grow.
            </motion.p>

            {/* Staggered CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                variant="primary"
                onClick={() => scrollTo('contact')}
              >
                <span>START A PROJECT</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </MagneticButton>

              <MagneticButton
                variant="secondary"
                onClick={() => scrollTo('work')}
              >
                <span>EXPLORE OUR WORK</span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Column: Real-Time Exploding 3D Pixel Matrix */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex items-stretch"
          >
            <InteractivePixelMatrix />
          </motion.div>
        </div>
      </div>

      {/* Bottom full-width capability strip & scroll indicator */}
      <div className="agency-container relative z-10 mt-10 border-t border-[#0a0a0d]/14 pt-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 sm:flex sm:flex-wrap sm:items-center sm:gap-x-8">
            {CAPABILITY_MARKERS.map((marker, i) => {
              const isHighlighted = activePillar === i;
              return (
                <motion.div
                  key={marker}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.65 + i * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onMouseEnter={() => setActivePillar(i)}
                  className="flex items-center gap-2.5 text-xs font-medium text-[#0a0a0d] transition-transform duration-300"
                  style={{
                    transform: isHighlighted && !prefersReducedMotion ? 'translateY(-2px)' : 'translateY(0)',
                  }}
                >
                  <span
                    className={`font-mono text-[11px] font-semibold tabular-nums transition-colors duration-300 ${
                      isHighlighted ? 'text-[#0047ff]' : 'text-[#686d7b]'
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <span
                    className={`whitespace-nowrap transition-colors duration-300 ${
                      isHighlighted ? 'text-[#0047ff]' : 'text-[#0a0a0d]'
                    }`}
                  >
                    {marker}
                  </span>
                </motion.div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollTo('about')}
            className="group inline-flex items-center gap-3 self-start text-xs font-mono uppercase tracking-[0.14em] text-[#434753] transition-colors hover:text-[#0047ff] sm:self-auto"
          >
            <span>Scroll to explore</span>
            <span className="relative flex h-8 w-5 items-center justify-center overflow-hidden rounded-sm border border-[#0a0a0d]/25 group-hover:border-[#0047ff]">
              <ArrowDown className="h-3.5 w-3.5 animate-scroll-line" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

