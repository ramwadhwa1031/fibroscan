import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { withBase } from '@/utils/url';

export interface ProcedureStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  note: string;
  avifSrcSet: string;
  webpSrcSet: string;
  fallbackSrc: string;
  alt: string;
}

interface ProcedureStepperProps {
  steps: ProcedureStep[];
}

export const ProcedureStepper: React.FC<ProcedureStepperProps> = ({ steps }) => {
  const [active, setActive] = useState(0);
  const current = steps[active];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
      {/* Interactive step list */}
      <div className="lg:col-span-6 space-y-2">
        {steps.map((step, idx) => {
          const isSelected = idx === active;
          return (
            <button
              key={step.number}
              type="button"
              onClick={() => setActive(idx)}
              aria-pressed={isSelected}
              className={`group relative flex w-full items-start gap-5 rounded-[1.5rem] border px-5 py-5 text-left transition-all duration-300 ${
                isSelected
                  ? 'border-botanical/25 bg-ivory-light shadow-editorial'
                  : 'border-transparent bg-transparent hover:border-botanical/12 hover:bg-ivory/50'
              }`}
            >
              <span
                className={`mt-1 font-serif text-[1.9rem] leading-none transition-colors ${
                  isSelected ? 'text-champagne-deep' : 'text-botanical/30 group-hover:text-botanical/60'
                }`}
              >
                {step.number}
              </span>
              <span className="flex-1">
                <span className="flex items-center justify-between gap-3">
                  <span className="font-serif text-[1.5rem] leading-tight text-botanical-deep">
                    {step.title}
                  </span>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isSelected ? 'translate-x-0 text-champagne-deep' : '-translate-x-1 text-botanical/25 group-hover:translate-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-1.5 block text-[14.5px] leading-relaxed text-charcoal-soft">
                  {step.subtitle}
                </span>
                {isSelected && (
                  <motion.span
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-3 block border-t border-botanical/10 pt-3 text-[13.5px] leading-relaxed text-charcoal-muted"
                  >
                    {step.description}
                  </motion.span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Animated stage illustration */}
      <div className="lg:col-span-6">
        <div className="relative overflow-hidden rounded-[2rem] border border-botanical/12 bg-ivory shadow-editorial">
          <div className="aspect-[4/3] w-full overflow-hidden bg-stone/25">
            <AnimatePresence mode="wait">
              <motion.picture
                key={current.number}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="block h-full w-full"
              >
                {current.avifSrcSet && (
                  <source type="image/avif" srcSet={current.avifSrcSet} sizes="(max-width:1024px) 100vw, 600px" />
                )}
                {current.webpSrcSet && (
                  <source type="image/webp" srcSet={current.webpSrcSet} sizes="(max-width:1024px) 100vw, 600px" />
                )}
                <img
                  src={withBase(current.fallbackSrc)}
                  alt={current.alt}
                  className="h-full w-full object-cover"
                />
              </motion.picture>
            </AnimatePresence>
          </div>
          <div className="flex flex-col gap-1 border-t border-botanical/10 bg-ivory-light px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-champagne-deep">
                Stage {current.number}
              </p>
              <p className="font-serif text-[1.35rem] text-botanical-deep">{current.title}</p>
            </div>
            <p className="max-w-xs text-[12.5px] leading-snug text-charcoal-muted sm:text-right">
              {current.note}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
