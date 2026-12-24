import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { withBase } from '@/utils/url';

interface Liver3DStageProps {
  liverAvif: string;
  liverWebp: string;
  liverFallback: string;
  alt: string;
}

const MODES = [
  {
    id: 'elasticity',
    label: 'Healthy Tissue',
    eyebrow: 'Baseline Perspective',
    headline: 'Supple elasticity & calm cellular architecture.',
    detail: 'Healthy liver tissue tends to feel soft and elastic, allowing gentle acoustic shear waves to glide calmly through.',
    ringColor: 'rgba(169,184,161,0.55)',
    glow: 'radial-gradient(circle, rgba(169,184,161,0.42) 0%, rgba(41,72,61,0) 70%)',
    duration: 18,
  },
  {
    id: 'stiffness',
    label: 'Stiffness (VCTE™)',
    eyebrow: 'Fibrosis Assessment',
    headline: 'Shear-wave velocity reflects tissue stiffness.',
    detail: 'Vibration-Controlled Transient Elastography gauges elasticity externally without surgery or needles—supporting clinical review.',
    ringColor: 'rgba(214,154,88,0.68)',
    glow: 'radial-gradient(circle, rgba(214,154,88,0.45) 0%, rgba(41,72,61,0) 70%)',
    duration: 11,
  },
  {
    id: 'steatosis',
    label: 'Fat Content (CAP™)*',
    eyebrow: 'Steatosis Concept',
    headline: 'Ultrasound attenuation observes fatty change.',
    detail: '*Listed on compatible mini+ 430 configurations. Confirm with Phase 11 centre whether CAP™ reporting is enabled on your slot.',
    ringColor: 'rgba(230,188,138,0.72)',
    glow: 'radial-gradient(circle, rgba(230,188,138,0.42) 0%, rgba(41,72,61,0) 70%)',
    duration: 14,
  },
] as const;

/**
 * Interactive 3D perspective rotating-ring liver visualization (zero heavy WebGL, silky 60fps).
 */
export const Liver3DStage: React.FC<Liver3DStageProps> = ({
  liverAvif,
  liverWebp,
  liverFallback,
  alt,
}) => {
  const [activeId, setActiveId] = useState<(typeof MODES)[number]['id']>('stiffness');
  const mode = MODES.find((m) => m.id === activeId) || MODES[1];

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [14, -14]), { stiffness: 130, damping: 20 });
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-16, 16]), { stiffness: 130, damping: 20 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <div
      className="relative overflow-hidden rounded-[2.25rem] border border-ivory/18 bg-botanical-deep/95 p-6 text-ivory-light shadow-editorial-lg sm:p-9"
      onMouseMove={handleMove}
      onMouseLeave={() => {
        px.set(0);
        py.set(0);
      }}
    >
      {/* Dynamic mode glow */}
      <motion.div
        key={mode.id}
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="pointer-events-none absolute inset-0"
        style={{ background: mode.glow }}
        aria-hidden="true"
      />

      {/* Mode toggle bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
        <span className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-champagne-light">
          Interactive 3D Liver Model · Move Cursor
        </span>
        <div className="flex flex-wrap gap-1.5 rounded-full border border-ivory/18 bg-ivory/8 p-1" role="tablist">
          {MODES.map((m) => {
            const active = m.id === activeId;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(m.id)}
                className={`rounded-full px-3.5 py-1.5 text-[11.5px] font-semibold transition ${
                  active
                    ? 'bg-champagne text-botanical-deep shadow-sm'
                    : 'text-ivory/80 hover:text-ivory-light'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* True 3D perspective orbiting stage */}
      <div className="relative z-10 mx-auto my-6 flex h-[310px] w-full max-w-[460px] items-center justify-center sm:h-[360px]" style={{ perspective: '1100px' }}>
        <motion.div
          style={{
            rotateX: rx,
            rotateY: ry,
            transformStyle: 'preserve-3d',
          }}
          className="relative flex h-full w-full items-center justify-center"
        >
          {/* Orbiting 3D Ring 1 */}
          <motion.div
            animate={{ rotateZ: 360 }}
            transition={{ duration: mode.duration, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute h-[250px] w-[250px] rounded-full sm:h-[300px] sm:w-[300px]"
            style={{
              border: `1.5px solid ${mode.ringColor}`,
              transform: 'rotateX(68deg) rotateY(-16deg)',
              boxShadow: `0 0 28px ${mode.ringColor}`,
            }}
            aria-hidden="true"
          />

          {/* Orbiting 3D Ring 2 */}
          <motion.div
            animate={{ rotateZ: -360 }}
            transition={{ duration: mode.duration * 1.35, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute h-[290px] w-[290px] rounded-full sm:h-[350px] sm:w-[350px]"
            style={{
              border: '1px dashed rgba(233,226,213,0.34)',
              transform: 'rotateX(72deg) rotateY(22deg)',
            }}
            aria-hidden="true"
          />

          {/* Sculpted 3D Liver Core floating forward in Z-space */}
          <motion.div
            animate={{
              y: [0, -11, 0],
              rotateY: [-4, 4, -4],
            }}
            transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transform: 'translateZ(48px)' }}
            className="relative h-[210px] w-[210px] overflow-hidden rounded-[2.25rem] border border-ivory/30 bg-ivory/10 shadow-[0_36px_70px_-20px_rgba(0,0,0,0.6)] sm:h-[246px] sm:w-[246px]"
          >
            <picture>
              <source type="image/avif" srcSet={liverAvif} sizes="260px" />
              <source type="image/webp" srcSet={liverWebp} sizes="260px" />
              <img
                src={withBase(liverFallback)}
                alt={alt}
                className="h-full w-full object-cover"
              />
            </picture>
            {/* Subtle warm specular sweep */}
            <motion.div
              aria-hidden="true"
              animate={{ x: ['-120%', '140%'] }}
              transition={{ duration: 5.2, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-y-0 w-24 -skew-x-12 bg-gradient-to-r from-transparent via-ivory/25 to-transparent"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Caption */}
      <motion.div
        key={mode.headline}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 border-t border-ivory/15 pt-5 text-center sm:text-left sm:flex sm:items-end sm:justify-between sm:gap-6"
      >
        <div>
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-champagne-light">
            {mode.eyebrow}
          </p>
          <p className="mt-1 font-serif text-[1.45rem] leading-snug text-ivory-light">
            {mode.headline}
          </p>
        </div>
        <p className="mt-2 max-w-sm text-[13.5px] leading-relaxed text-ivory/75 sm:mt-0 sm:text-right">
          {mode.detail}
        </p>
      </motion.div>
    </div>
  );
};
