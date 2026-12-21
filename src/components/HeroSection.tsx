import { useEffect, useState } from 'react';
import { ArrowRight, Calendar, Pause, Play } from 'lucide-react';
import { BRAND, HERO_SLIDES } from '../data/kshemData';

interface HeroSectionProps {
  onScheduleVisit: () => void;
  onExploreProject: () => void;
}

const SLIDE_DURATION_MS = 7000;

export function HeroSection({
  onScheduleVisit,
  onExploreProject,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  return (
    <section
      id="top"
      aria-label="KSHEM REALTY flagship project showcase"
      className="relative flex min-h-[92vh] w-full items-center overflow-hidden bg-[#071526] pt-[76px]"
    >
      {/* Seamless auto-playing architectural reel (compositor transform + opacity crossfade) */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-[1600ms] ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover object-center ${
                  isActive ? slide.motionClass : ''
                } ${!isPlaying ? 'hero-motion-paused' : ''}`}
              />
            </div>
          );
        })}

        {/* Lightened corporate scrims so architectural imagery shines through while preserving text contrast */}
        <div className="absolute inset-0 z-20 bg-gradient-to-r from-[#071526]/72 via-[#0B1F3A]/42 to-[#071526]/12" />
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#071526]/58 via-transparent to-[#071526]/18" />
      </div>

      {/* Hero foreground content */}
      <div className="relative z-30 mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="max-w-2xl">
          {/* Clean unboxed brand tagline */}
          <p className="mb-4 text-xs font-semibold tracking-[0.22em] text-[#DFB54B] sm:text-sm">
            {BRAND.taglineItems.join('  •  ')}
          </p>

          <h1
            className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[62px]"
            style={{ textWrap: 'balance' }}
          >
            KSHEM REALTY
          </h1>

          <div className="mt-4 h-[3px] w-16 bg-[#C99A2E]" aria-hidden="true" />

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
            A thoughtfully planned <strong className="font-semibold text-white">8-building residential enclave</strong> by <strong className="font-semibold text-white">KSHEM REALTY</strong> in Kasheli, Thane–Bhiwandi—built around everyday comfort, lasting construction, and transparent home registrations.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={onScheduleVisit}
              className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#C99A2E] via-[#DFB54B] to-[#C99A2E] px-8 py-3.5 text-sm font-bold tracking-wide text-[#071526] shadow-[0_12px_28px_-6px_rgba(201,154,46,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-6px_rgba(223,181,75,0.65)] active:translate-y-0 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F3A]"
            >
              <Calendar className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:scale-110" />
              Schedule a Site Visit
            </button>

            <button
              type="button"
              onClick={onExploreProject}
              className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full border border-white/45 bg-white/10 px-8 py-3.5 text-sm font-semibold tracking-wide text-white backdrop-blur-sm shadow-[0_8px_20px_-6px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#0B1F3A] active:translate-y-0 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB54B]"
            >
              Explore Project
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Bottom reel controls & active architectural frame label */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 sm:mt-20">
          <div className="flex items-center gap-4 text-xs text-slate-300">
            <span className="font-medium text-white">
              {HERO_SLIDES[activeIndex].caption}
            </span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span>Kasheli, Thane–Bhiwandi</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero showcase slides">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`View slide ${idx + 1}: ${slide.caption}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB54B] ${
                    idx === activeIndex
                      ? 'w-8 bg-[#C99A2E]'
                      : 'w-2.5 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause background reel' : 'Play background reel'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white/85 transition-colors hover:border-white hover:bg-white/15 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB54B]"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
