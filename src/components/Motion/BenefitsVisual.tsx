import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { withBase } from '@/utils/url';

const HIGHLIGHTS = [
  'Measure Liver Stiffness (VCTE)',
  'Assess Fat Content (CAP)',
  'Early Fibrosis Insight',
];

/**
 * Animated FibroScan benefits showcase card matching Screenshot 1:
 * Deep botanical surface, golden-lit anatomical liver, sleek external probe,
 * continuous rippling acoustic shear waves, and crisp checklist.
 */
export const BenefitsVisual: React.FC = () => {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-botanical/20 bg-gradient-to-br from-[#193329] via-[#214034] to-[#12261F] p-6 text-ivory-light shadow-editorial-lg sm:p-8">
      {/* Ambient golden glow behind the liver */}
      <div
        className="pointer-events-none absolute -left-8 top-1/2 h-[340px] w-[340px] -translate-y-1/2 rounded-full blur-3xl opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(230, 185, 115, 0.72) 0%, rgba(214, 154, 88, 0.16) 52%, transparent 72%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            'radial-gradient(ellipse at 65% 58%, rgba(169, 200, 170, 0.35) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      {/* Top FibroScan header & champagne divider */}
      <div className="relative z-10 text-center">
        <div className="inline-flex flex-col items-center">
          <span className="font-sans text-[1.95rem] font-bold tracking-[-0.02em] text-ivory-light sm:text-[2.25rem]">
            Fibro<span className="font-semibold text-[#F1EDE5]">Scan</span>
          </span>
          <span className="mt-0.5 h-[2px] w-28 rounded-full bg-gradient-to-r from-transparent via-champagne to-transparent" />
        </div>
        <div className="mt-2.5 flex items-center justify-center gap-3 text-[12px] font-medium tracking-[0.06em] text-ivory/88 sm:text-[13.5px]">
          <span className="hidden h-[1px] w-10 bg-champagne/75 sm:inline-block" aria-hidden="true" />
          <span>A Smarter Way to Assess Liver Health</span>
          <span className="hidden h-[1px] w-10 bg-champagne/75 sm:inline-block" aria-hidden="true" />
        </div>
      </div>

      {/* Main animated visual: glowing golden liver + rippling waves + probe + checklist */}
      <div className="relative z-10 mt-6 grid min-h-[260px] items-center gap-5 sm:grid-cols-12 sm:min-h-[290px]">
        {/* Liver + animated probe pulse stage */}
        <div className="relative flex h-[240px] items-center justify-center sm:col-span-7 sm:h-[280px]">
          {/* Animated concentric acoustic wave ripples radiating from probe toward liver */}
          <svg
            viewBox="0 0 360 260"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            {[0, 1, 2, 3].map((i) => (
              <motion.circle
                key={i}
                cx="265"
                cy="185"
                r="26"
                fill="none"
                stroke={i % 2 === 0 ? '#7EC6DA' : '#C9D4C0'}
                strokeWidth={i % 2 === 0 ? 2.4 : 1.5}
                initial={{ r: 22, opacity: 0.78 }}
                animate={{ r: 168, opacity: 0 }}
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  delay: i * 0.85,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            ))}
            {/* Focused acoustic wave cone glow */}
            {[0, 1, 2].map((i) => (
              <motion.path
                key={`arc-${i}`}
                d="M 225 142 Q 198 168 206 206"
                fill="none"
                stroke="#9FE0F0"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0.7, opacity: 0, x: 24, y: 18 }}
                animate={{ pathLength: 1, opacity: [0, 0.9, 0], x: -66, y: -42 }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  delay: i * 0.72,
                  ease: 'easeOut',
                }}
              />
            ))}
          </svg>

          {/* Golden backlit anatomical liver */}
          <motion.img
            src={withBase('/images/liver-3d-plate.webp')}
            alt="Golden-lit anatomical liver illustrating non-invasive FibroScan ultrasound assessment"
            width={563}
            height={397}
            loading="lazy"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10 mr-10 mb-6 w-[215px] select-none object-contain sm:mr-14 sm:w-[258px]"
            style={{
              filter:
                'sepia(0.38) saturate(1.38) brightness(1.18) drop-shadow(0 0 28px rgba(235, 190, 112, 0.62)) drop-shadow(0 18px 26px rgba(0, 0, 0, 0.38))',
            }}
          />

          {/* Sleek angled FibroScan-style probe emitting the waves */}
          <motion.div
            animate={{ x: [0, -3, 0], y: [0, -2, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -bottom-3 -right-2 z-20 sm:-bottom-4 sm:-right-3"
            style={{ transform: 'rotate(-28deg)' }}
            aria-hidden="true"
          >
            <div className="relative flex items-center">
              {/* Ultrasound transducer head */}
              <div className="h-14 w-5 rounded-l-full border border-[#8FD4E6]/60 bg-gradient-to-b from-[#335F73] via-[#1C3B4B] to-[#0E2430] shadow-[0_0_20px_rgba(126,198,218,0.55)]" />
              <div className="h-16 w-2.5 bg-gradient-to-b from-[#DCE3D5] via-[#9BA89E] to-[#6E7C73]" />
              {/* White ergonomic handle */}
              <div className="flex h-[70px] w-36 items-center justify-center rounded-r-[2rem] border border-white/40 bg-gradient-to-b from-[#F4F2EE] via-[#DFDBD3] to-[#C2BDB4] shadow-[0_18px_28px_rgba(0,0,0,0.42)]">
                <span className="font-sans text-[13px] font-bold tracking-[0.02em] text-[#29483D]">
                  FibroScan
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right checklist */}
        <ul className="relative z-20 space-y-4 sm:col-span-5 sm:pl-2">
          {HIGHLIGHTS.map((item, idx) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, x: 14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.1 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-start gap-3"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#689A6D] text-[#12261F] shadow-sm">
                <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
              </span>
              <span className="font-sans text-[14.5px] font-medium leading-snug text-ivory-light sm:text-[15.5px]">
                {item}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
};
