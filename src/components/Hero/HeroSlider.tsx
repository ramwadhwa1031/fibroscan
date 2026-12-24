import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Pause,
  Phone,
  Play,
  ShieldCheck,
  Target,
  Timer,
} from 'lucide-react';
import { BUSINESS } from '@/data/business';
import { withBase } from '@/utils/url';

const SLIDE_DURATION_MS = 6000;

interface SlideDef {
  id: string;
  eyebrow: string;
  line1: string;
  line2: string;
  line3: string;
  copy: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  framed: boolean;
  showPedestal: boolean;
  bgGradient: string;
}

const SLIDES: SlideDef[] = [
  {
    id: 'slide-1-device',
    eyebrow: '',
    line1: 'FibroScan in Mohali:',
    line2: 'Your Liver Health',
    line3: 'Deserves a Closer Look',
    copy: 'Advanced, non-invasive liver assessment for a healthier tomorrow.',
    image: '/images/slide-1-hero.webp',
    imageAlt: 'FibroScan portable diagnostic device with orange M probe',
    imageWidth: 1135,
    imageHeight: 776,
    framed: false,
    showPedestal: true,
    bgGradient:
      'linear-gradient(112deg, #F6F1E6 0%, #EFE9DA 42%, #CAD7C2 68%, #6D9372 87%, #2D5142 100%)',
  },
  {
    id: 'slide-2-clinic',
    eyebrow: 'VCTE & CAP Assessment',
    line1: 'FibroScan in Mohali:',
    line2: 'Modern Outpatient',
    line3: 'Liver Assessment',
    copy: 'Non-invasive stiffness (VCTE) and fat (CAP) scans in minutes.',
    image: '/images/slide-2-hero.webp',
    imageAlt: 'FibroScan machine mounted on stainless trolley in a modern sunlit clinic room',
    imageWidth: 1200,
    imageHeight: 800,
    framed: true,
    showPedestal: false,
    bgGradient:
      'linear-gradient(112deg, #F2EDE2 0%, #E3E8DA 46%, #94AF93 76%, #29483D 100%)',
  },
  {
    id: 'slide-3-exam',
    eyebrow: 'FibroScan mini+ 430',
    line1: 'FibroScan in Mohali:',
    line2: 'Gentle Scan,',
    line3: 'No Surgery or Biopsy',
    copy: 'Quick external probe assessment for clear physician follow-up.',
    image: '/images/slide-3-hero.webp',
    imageAlt: 'FibroScan liver elastography exam in clinic with glowing 3D liver visual',
    imageWidth: 1200,
    imageHeight: 800,
    framed: true,
    showPedestal: false,
    bgGradient:
      'linear-gradient(112deg, #F4EFE4 0%, #DDE4D5 45%, #84A386 76%, #244437 100%)',
  },
];

// Exact 2-line icon pill structure matching reference screenshot
const HERO_PILLS = [
  { Icon: ShieldCheck, top: 'Safe &', bottom: 'Non-Invasive' },
  { Icon: Timer, top: 'Quick', bottom: 'Results' },
  { Icon: Target, top: 'High', bottom: 'Accuracy' },
  { Icon: HeartHandshake, top: 'Better', bottom: 'Patient Care' },
];

export const HeroSlider: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const reducedRef = useRef(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const deviceX = useSpring(useTransform(mx, [-0.5, 0.5], [-16, 16]), { stiffness: 120, damping: 22 });
  const deviceY = useSpring(useTransform(my, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 22 });
  const auraX = useSpring(useTransform(mx, [-0.5, 0.5], [14, -14]), { stiffness: 80, damping: 22 });
  const auraY = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 80, damping: 22 });

  useEffect(() => {
    reducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  const go = (next: number) => setIndex((next + SLIDES.length) % SLIDES.length);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || reducedRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const slide = SLIDES[index];
  const openBooking = () => {
    window.dispatchEvent(new CustomEvent('tfd:open-booking', { detail: { source: 'Hero' } }));
  };

  return (
    <section
      className="relative overflow-hidden transition-all duration-700"
      style={{ background: slide.bgGradient }}
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(delta) > 48) go(index + (delta < 0 ? 1 : -1));
        touchStartX.current = null;
      }}
      aria-roledescription="carousel"
      aria-label="Tricity Fibroscan Diagnostic hero showcase"
    >
      {/* Ambient glowing botanical liver aura (Slide 1 & 2) */}
      {!slide.id.includes('exam') && (
        <motion.div
          style={{ x: auraX, y: auraY }}
          animate={{ scale: [1, 1.05, 1], opacity: [0.34, 0.46, 0.34] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -right-10 top-6 hidden w-[360px] lg:block xl:w-[420px]"
          aria-hidden="true"
        >
          <div
            className="absolute inset-0 rounded-full blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(220, 240, 214, 0.72) 0%, transparent 70%)' }}
          />
          <img
            src={withBase('/images/liver-3d-plate.webp')}
            alt=""
            width={563}
            height={397}
            className="relative w-full object-contain"
            style={{
              filter: 'hue-rotate(68deg) saturate(0.65) brightness(1.42) drop-shadow(0 0 26px rgba(233,245,224,0.85))',
              opacity: 0.56,
            }}
          />
        </motion.div>
      )}

      {/* Main layout: Mobile = image TOP / text BELOW; Desktop = text LEFT / image RIGHT */}
      <div className="container-editorial relative z-10 grid min-h-[calc(100svh-112px)] grid-cols-1 items-center gap-8 pb-20 pt-8 lg:min-h-[640px] lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-10">
        {/* Right (Desktop) / Top (Phone): 3 High-Res Supplied Images */}
        <div className="relative order-1 flex flex-col items-center justify-center lg:order-2 lg:col-span-6">
          <div className="relative flex w-full max-w-[380px] flex-col items-center justify-end sm:max-w-[500px] lg:max-w-[600px]">
            {/* Pulsing champagne shear-wave rings */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
              {[0, 1, 2].map((r) => (
                <motion.span
                  key={`${slide.id}-${r}`}
                  className="absolute rounded-full border border-[#E6B982]/65"
                  style={{ width: '58%', aspectRatio: '1 / 1' }}
                  initial={{ scale: 0.74, opacity: 0 }}
                  animate={{ scale: [0.74, 1.48], opacity: [0.65, 0] }}
                  transition={{
                    duration: 4.4,
                    repeat: Infinity,
                    delay: r * 1.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              ))}
            </div>

            <motion.div
              style={{ x: deviceX, y: deviceY }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 flex w-full items-end justify-center"
            >
              <AnimatePresence mode="wait">
                {slide.framed ? (
                  <motion.div
                    key={slide.image}
                    initial={{ opacity: 0, scale: 0.94, x: 24 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.96, x: -24 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full overflow-hidden rounded-[2rem] border-[3px] border-[#E6B982]/65 bg-[#1D342C] p-1.5 shadow-[0_32px_64px_-22px_rgba(14,34,26,0.52)]"
                  >
                    <img
                      src={withBase(slide.image)}
                      alt={slide.imageAlt}
                      width={slide.imageWidth}
                      height={slide.imageHeight}
                      loading="eager"
                      fetchPriority="high"
                      decoding="sync"
                      className="aspect-[3/2] h-auto w-full rounded-[1.6rem] object-cover"
                    />
                  </motion.div>
                ) : (
                  <motion.img
                    key={slide.image}
                    src={withBase(slide.image)}
                    alt={slide.imageAlt}
                    width={slide.imageWidth}
                    height={slide.imageHeight}
                    loading="eager"
                    fetchPriority="high"
                    decoding="sync"
                    initial={{ opacity: 0, scale: 0.92, y: 18 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -14 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="mx-auto h-auto w-full max-w-[530px] select-none object-contain"
                    style={{
                      filter: 'drop-shadow(0 26px 34px rgba(18, 38, 30, 0.32))',
                    }}
                  />
                )}
              </AnimatePresence>
            </motion.div>

            {/* Cream 3D cylindrical pedestal beneath Slide 1 cutout */}
            {slide.showPedestal && (
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative -mt-5 w-[92%] max-w-[530px] sm:-mt-7"
                aria-hidden="true"
              >
                <div
                  className="relative z-10 h-9 w-full rounded-[50%] border border-white/75 sm:h-11"
                  style={{
                    background: 'linear-gradient(180deg, #F7F3EA 0%, #E7E0D1 65%, #D6CEC0 100%)',
                    boxShadow: 'inset 0 -3px 10px rgba(41,72,61,0.12)',
                  }}
                >
                  <div
                    className="mx-auto mt-2.5 h-4 w-[76%] rounded-[50%] blur-md sm:h-5"
                    style={{ background: 'rgba(20, 42, 33, 0.34)' }}
                  />
                </div>
                <div
                  className="-mt-4 h-10 w-full rounded-b-[50%/28%] sm:-mt-5 sm:h-14"
                  style={{
                    background: 'linear-gradient(90deg, #CCC5B5 0%, #F1ECE1 28%, #EAE2D3 62%, #BCB4A3 100%)',
                    boxShadow: '0 20px 36px -10px rgba(16, 38, 29, 0.44)',
                  }}
                />
              </motion.div>
            )}
          </div>
        </div>

        {/* Left (Desktop) / Below (Phone): Exact screenshot typography, pills & CTA glow */}
        <div className="relative z-20 order-2 lg:order-1 lg:col-span-6 lg:pr-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.32 }}
            >
              {/* Eyebrow */}
              {slide.eyebrow && (
                <motion.p
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  className="mb-4 inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.2em] text-[#173227]"
                >
                  <span className="inline-block h-[2px] w-8 bg-[#D69A58]" aria-hidden="true" />
                  {slide.eyebrow}
                </motion.p>
              )}

              {/* Headline */}
              {index === 0 ? (
                <h1 className="font-serif text-[clamp(2.35rem,4.6vw,4.25rem)] leading-[1.03] tracking-[-0.025em] text-[#0F3323]">
                  <span className="block overflow-hidden">
                    <motion.span
                      className="block"
                      initial={{ y: '105%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{ duration: 0.62, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {slide.line1}
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden">
                    <motion.span
                      className="block"
                      initial={{ y: '105%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{ duration: 0.62, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {slide.line2}
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden pb-1">
                    <motion.span
                      className="block italic text-[#B37829]"
                      initial={{ y: '105%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{ duration: 0.62, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {slide.line3}
                    </motion.span>
                  </span>
                </h1>
              ) : (
                <p
                  role="heading"
                  aria-level={2}
                  className="font-serif text-[clamp(2.35rem,4.6vw,4.25rem)] leading-[1.03] tracking-[-0.025em] text-[#0F3323]"
                >
                  <span className="block overflow-hidden">
                    <motion.span
                      className="block"
                      initial={{ y: '105%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {slide.line1}
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden">
                    <motion.span
                      className="block"
                      initial={{ y: '105%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {slide.line2}
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden pb-1">
                    <motion.span
                      className="block italic text-[#B37829]"
                      initial={{ y: '105%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {slide.line3}
                    </motion.span>
                  </span>
                </p>
              )}

              {/* Crisp subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.36 }}
                className="mt-4 text-[15.5px] font-medium leading-[1.55] text-[#26382E] sm:text-[17px]"
              >
                {slide.copy}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          {/* 4 identical 2-line icon highlight cards (exact screenshot layout!) */}
          <div className="mt-6 grid max-w-[540px] grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {HERO_PILLS.map(({ Icon, top, bottom }, idx) => (
              <motion.div
                key={bottom}
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.4 + idx * 0.08, duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center justify-center rounded-2xl border border-[#29483D]/14 bg-[#FBF8F2]/90 px-2.5 py-3.5 text-center shadow-[0_10px_22px_-16px_rgba(20,42,33,0.28)] backdrop-blur-sm transition-transform duration-250 hover:-translate-y-1 hover:border-[#D69A58]/55"
              >
                <Icon className="h-6 w-6 text-[#173A2B]" strokeWidth={1.85} aria-hidden="true" />
                <span className="mt-2 block text-[12px] font-semibold leading-[1.28] text-[#173227]">
                  {top}
                  <br />
                  {bottom}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Primary CTAs — exact screenshot dark pill with golden bottom glow + cream Call Now */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.62, duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={openBooking}
              className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded-full px-8 py-3 text-[14.5px] font-semibold text-[#F7F3EA] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
              style={{
                background: 'linear-gradient(180deg, #1F4434 0%, #0F2B1F 100%)',
                boxShadow:
                  '0 12px 28px -10px rgba(214, 154, 88, 0.72), 0 10px 22px -10px rgba(15, 43, 31, 0.65), inset 0 -2px 0 rgba(230, 185, 130, 0.7)',
              }}
            >
              Book Appointment
              <ArrowRight className="h-4 w-4 text-[#F3D19E]" aria-hidden="true" />
            </button>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full border border-[#29483D]/30 bg-[#FAF6EE]/80 px-7 py-3 text-[14.5px] font-semibold text-[#173227] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FAF6EE] active:scale-[0.98]"
            >
              <Phone className="h-4 w-4 text-[#29483D]" aria-hidden="true" />
              Call Now
            </a>
          </motion.div>

          {/* Slider controls */}
          <div className="mt-7 flex max-w-[540px] items-center justify-between gap-4 border-t border-[#29483D]/14 pt-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
              {SLIDES.map((s, idx) => {
                const active = idx === index;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => go(idx)}
                    className={`relative h-2 overflow-hidden rounded-full transition-all duration-300 ${
                      active ? 'w-14 bg-[#29483D]/18' : 'w-2.5 bg-[#29483D]/28 hover:bg-[#29483D]/55'
                    }`}
                  >
                    {active && (
                      <motion.span
                        key={`${index}-${paused}`}
                        className="absolute inset-y-0 left-0 w-full origin-left bg-[#D69A58]"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: paused ? 0 : 1 }}
                        transition={{ duration: paused ? 0.2 : SLIDE_DURATION_MS / 1000, ease: 'linear' }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-label="Previous slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#29483D]/25 bg-[#FAF6EE]/80 text-[#173227] transition hover:bg-[#FAF6EE] active:scale-95"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#29483D]/25 bg-[#FAF6EE]/80 text-[#173227] transition hover:bg-[#FAF6EE] active:scale-95"
              >
                {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
              </button>
              <button
                type="button"
                onClick={() => go(index + 1)}
                aria-label="Next slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#29483D]/25 bg-[#FAF6EE]/80 text-[#173227] transition hover:bg-[#FAF6EE] active:scale-95"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom flowing botanical-green & champagne wave divider */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 overflow-hidden leading-none" aria-hidden="true">
        <svg viewBox="0 0 1440 110" className="block h-[54px] w-full sm:h-[78px]" preserveAspectRatio="none">
          <path
            d="M0 32 C 260 108, 620 112, 940 58 C 1180 18, 1340 4, 1440 16 L 1440 110 L 0 110 Z"
            fill="#29483D"
            fillOpacity="0.24"
          />
          <path
            d="M0 54 C 310 116, 700 114, 1030 62 C 1220 32, 1360 22, 1440 34 L 1440 110 L 0 110 Z"
            fill="#EFEAE0"
          />
          <path
            d="M0 44 C 290 108, 680 108, 1010 56 C 1210 24, 1355 14, 1440 24"
            fill="none"
            stroke="#D69A58"
            strokeWidth="2.5"
            strokeOpacity="0.82"
          />
        </svg>
      </div>
    </section>
  );
};
