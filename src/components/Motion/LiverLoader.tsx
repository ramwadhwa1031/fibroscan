import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const LOADER_KEY = 'tfd_loader_seen';

/**
 * First-visit splash screen / loader (max 1.65s):
 * - Uses 100dvh + safe-area insets + touch-none for flawless mobile Safari & Chrome rendering
 * - Liver outline draws itself -> single champagne shear-wave pulse -> opens smoothly into hero
 * - Skips instantaneously on subsequent visits in the same session (no flash via inline <head> class)
 */
export const LiverLoader: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const alreadySeen = document.documentElement.classList.contains('tfd-splash-seen');
    if (alreadySeen) {
      setVisible(false);
      setEnabled(false);
      return;
    }

    setEnabled(true);
    try {
      window.sessionStorage.setItem(LOADER_KEY, '1');
    } catch {
      // ignore storage issues
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const duration = reduced ? 320 : 1620;
    const timer = window.setTimeout(() => {
      document.documentElement.classList.add('tfd-splash-done');
      setVisible(false);
      document.body.style.overflow = prevOverflow;
    }, duration);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (!enabled && !visible) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="tfd-splash"
          initial={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.96 }}
          transition={{ duration: 0.56, ease: [0.76, 0, 0.24, 1] }}
          className="tfd-splash-overlay fixed inset-0 z-[250] flex h-[100dvh] min-h-[100svh] w-full touch-none flex-col items-center justify-center bg-[#29483D] px-6 text-[#E9E2D5]"
          style={{
            paddingTop: 'max(1.5rem, env(safe-area-inset-top, 0px))',
            paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom, 0px))',
          }}
          aria-hidden="true"
        >
          {/* Ambient radial glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 44%, rgba(214, 154, 88, 0.22) 0%, rgba(41, 72, 61, 0) 62%)',
            }}
          />

          <div className="relative flex flex-col items-center text-center">
            <div className="relative flex h-40 w-44 items-center justify-center sm:h-48 sm:w-52">
              {/* Single champagne shear-wave pulse */}
              <motion.span
                initial={{ scale: 0.35, opacity: 0 }}
                animate={{ scale: [0.35, 1.38], opacity: [0, 0.72, 0] }}
                transition={{ delay: 0.65, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="absolute h-36 w-36 rounded-full border-2 border-[#D69A58] sm:h-44 sm:w-44"
              />
              <motion.span
                initial={{ scale: 0.35, opacity: 0 }}
                animate={{ scale: [0.35, 1.65], opacity: [0, 0.38, 0] }}
                transition={{ delay: 0.78, duration: 0.76, ease: [0.22, 1, 0.36, 1] }}
                className="absolute h-36 w-36 rounded-full border border-[#C9D4C0]/70 sm:h-44 sm:w-44"
              />

              {/* Self-drawing anatomical liver outline */}
              <svg viewBox="0 0 120 90" className="relative h-28 w-36 overflow-visible sm:h-32 sm:w-40">
                <motion.path
                  d="M16 44 C16 20 35 12 56 14 C69 15 80 18 96 18 C105 18 110 24 109 32 C108 49 91 66 67 71 C58 73 48 75 39 79 C24 85 16 68 16 44 Z"
                  fill="none"
                  stroke="#E9E2D5"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.25 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M62 20 C60 32 58 46 53 60"
                  fill="none"
                  stroke="#D69A58"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.95 }}
                  transition={{ delay: 0.44, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="mt-1 font-serif text-[1.95rem] tracking-[0.06em] text-[#EFEAE0] sm:text-[2.2rem]"
            >
              TRICITY
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ delay: 0.42, duration: 0.4 }}
              className="mt-1 text-[10.5px] font-semibold uppercase tracking-[0.26em] text-[#E6B982]"
            >
              Fibroscan Diagnostic
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.56, duration: 0.4 }}
              className="mt-1.5 text-[11px] font-medium tracking-[0.12em] text-[#E9E2D5]/70"
            >
              Phase 11 · Mohali
            </motion.p>

            {/* Hairline champagne progress indicator */}
            <div className="mt-8 h-[2px] w-32 overflow-hidden rounded-full bg-[#E9E2D5]/20">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-[#D69A58]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
