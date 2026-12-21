import { useEffect, useRef, useState } from 'react';
import { MILESTONES } from '../data/kshemData';

function AnimatedCounter({
  target,
  suffix,
  start,
}: {
  target: number;
  suffix: string;
  start: boolean;
}) {
  const [count, setCount] = useState(target);

  useEffect(() => {
    if (!start) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(target);
      return;
    }

    let rafId = 0;
    const duration = 1200;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    setCount(0);
    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [start, target]);

  return (
    <span className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export function StatsBar() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      aria-label="Proven trust and project milestones"
      className="relative z-30 bg-[#0B1F3A] border-t-2 border-[#C99A2E]"
    >
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-12">
        <div className="grid grid-cols-2 gap-y-8 gap-x-6 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-white/12">
          {MILESTONES.map((stat) => (
            <div key={stat.id} className="lg:px-8 first:lg:pl-0 last:lg:pr-0">
              <div className="font-display text-4xl font-bold tracking-tight text-[#DFB54B] sm:text-[46px]">
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  start={inView}
                />
              </div>
              <div className="mt-2 font-display text-base font-semibold text-white">
                {stat.label}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
