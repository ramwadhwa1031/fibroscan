import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { withBase } from '@/utils/url';

gsap.registerPlugin(ScrollTrigger);

const STATES = [
  {
    key: 'healthy',
    index: '01',
    label: 'Healthy',
    title: 'Supple Liver Tissue',
    body: 'Healthy liver tissue is soft and elastic, allowing gentle shear waves to pass smoothly.',
  },
  {
    key: 'fat',
    index: '02',
    label: 'Fat (CAP)',
    title: 'Fatty Change Assessment',
    body: 'CAP measures ultrasound attenuation to help doctors assess excess fat droplets inside liver cells.',
  },
  {
    key: 'stiffness',
    index: '03',
    label: 'Stiffness (Fibrosis)',
    title: 'Liver Elasticity & Scarring',
    body: 'VCTE measures shear-wave speed to help doctors evaluate liver stiffness related to fibrosis or cirrhosis.',
  },
] as const;

/**
 * Pinned "Inside your liver" real WebGL 3D section.
 * Lazy-loads Three.js / React Three Fiber only when scrolled near.
 */
export const Liver3DSection: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [CanvasComponent, setCanvasComponent] = useState<React.ComponentType<{
    progressRef: React.MutableRefObject<number>;
    reduced: boolean;
    stillFallbackSrc: string;
  }> | null>(null);

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    // Lazy-load heavy WebGL chunk only when section approaches viewport
    const el = wrapperRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          import('./LiverWebGLCanvas').then((mod) => setCanvasComponent(() => mod.default));
          io.disconnect();
        }
      },
      { rootMargin: '320px 0px' },
    );
    io.observe(el);

    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Pin on desktop (>=1024px) for smooth scroll-driven 3D story; sticky fallback on mobile
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: '+=160%',
        pin: true,
        scrub: 0.55,
        refreshPriority: 10,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          const idx = self.progress < 0.34 ? 0 : self.progress < 0.68 ? 1 : 2;
          setActiveIdx(idx);
        },
      });
      return () => trigger.kill();
    });

    mm.add('(max-width: 1023px)', () => {
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: 'top 65%',
        end: 'bottom 35%',
        scrub: 0.5,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          const idx = self.progress < 0.34 ? 0 : self.progress < 0.68 ? 1 : 2;
          setActiveIdx(idx);
        },
      });
      return () => trigger.kill();
    });

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => {
      window.clearTimeout(refreshId);
      mm.revert();
    };
  }, []);

  const selectState = (idx: number) => {
    setActiveIdx(idx);
    progressRef.current = idx === 0 ? 0.08 : idx === 1 ? 0.5 : 0.92;
  };

  const current = STATES[activeIdx];
  const fallbackSrc = withBase('/images/liver-3d-plate.webp');

  return (
    <section
      ref={wrapperRef}
      id="inside-your-liver"
      className="relative flex items-center overflow-hidden bg-botanical text-ivory-light py-14 sm:py-16 lg:min-h-[100svh] lg:py-20"
    >
      <div className="container-editorial relative grid w-full gap-7 sm:gap-9 lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* Copy & state selector column */}
        <div className="order-2 lg:order-1 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span className="eyebrow-light">Inside your liver</span>
            <span className="rounded-full border border-ivory/25 bg-ivory/8 px-3 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ivory/85">
              Illustration
            </span>
          </div>

          <h2 className="mt-3 font-serif text-[clamp(1.75rem,3.6vw,3.4rem)] leading-[1.08] text-ivory-light lg:mt-4">
            {current.title}
          </h2>
          <p className="mt-3 max-w-md text-[14.5px] leading-[1.68] text-ivory/80 sm:text-[16px] lg:mt-4">
            {current.body}
          </p>

          {/* Compact 3-column pill switcher on mobile, stacked editorial rows on desktop */}
          <div
            className="mt-6 grid grid-cols-3 gap-2 lg:mt-8 lg:flex lg:flex-col lg:gap-2.5"
            role="tablist"
            aria-label="Liver assessment state"
          >
            {STATES.map((s, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={s.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectState(idx)}
                  className={`flex flex-col items-center justify-center gap-1 rounded-2xl border px-2 py-2.5 text-center transition-all duration-300 lg:flex-row lg:justify-start lg:gap-4 lg:px-4 lg:py-3.5 lg:text-left ${
                    active
                      ? 'border-champagne/75 bg-ivory/15 text-ivory-light'
                      : 'border-ivory/14 bg-transparent text-ivory/68 hover:border-ivory/28 hover:text-ivory-light'
                  }`}
                >
                  <span className={`font-serif text-[1.15rem] leading-none lg:text-[1.45rem] ${active ? 'text-champagne-light' : 'text-ivory/35'}`}>
                    {s.index}
                  </span>
                  <span className="font-sans text-[11px] font-semibold leading-tight tracking-[0.02em] sm:text-[12px] lg:text-[14px]">
                    {s.label}
                  </span>
                  <span
                    className={`hidden h-2 w-2 rounded-full transition-colors lg:ml-auto lg:block ${active ? 'bg-champagne' : 'bg-ivory/20'}`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-[11.5px] text-ivory/58 lg:mt-5 lg:text-[12px]">
            <span className="lg:hidden">Tap a stage above or scroll to explore the probe pulse.</span>
            <span className="hidden lg:inline">Scroll gently or select a stage above to inspect the acoustic probe pulse.</span>
          </p>
        </div>

        {/* Real WebGL 3D Canvas — responsive aspect/height for phones, tablets, and desktop */}
        <div className="relative order-1 lg:order-2 lg:col-span-7">
          <div className="relative h-[260px] w-full overflow-hidden rounded-[1.5rem] border border-ivory/15 bg-gradient-to-br from-botanical-soft/55 to-botanical-deep/85 shadow-editorial-lg sm:h-[340px] sm:rounded-[2rem] lg:h-[540px]">
            {CanvasComponent ? (
              <CanvasComponent
                progressRef={progressRef}
                reduced={reduced}
                stillFallbackSrc={fallbackSrc}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center p-8">
                <img
                  src={fallbackSrc}
                  alt="Liver illustration"
                  className="max-h-full w-auto max-w-full rounded-3xl object-contain opacity-90"
                />
              </div>
            )}

            <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-botanical-deep/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory/85 backdrop-blur-md">
              Illustration
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
