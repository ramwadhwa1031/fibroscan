import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { LogoMark } from '@/components/Brand/LogoMark';
import { BUSINESS, buildWhatsAppUrl } from '@/data/business';
import { normalizePathname, withBase } from '@/utils/url';

interface SiteHeaderProps {
  initialPath: string;
}

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'FibroScan Test', href: '/fibroscan-test-in-mohali/' },
  { label: 'Fatty Liver & Fibrosis', href: '/fatty-liver-fibroscan/' },
  { label: 'Procedure & FAQ', href: '/fibroscan-procedure/' },
  { label: 'Contact', href: '/contact/' },
];

const MOBILE_QUICK_LINKS = [
  { label: 'Our Equipment', href: '/our-equipment/' },
  { label: 'About FibroScan', href: '/about-fibroscan/' },
  { label: 'Health Guides', href: '/health-resources/' },
];

const TOP_MARQUEE_ITEMS = [
  'FibroScan in Mohali',
  'FibroScan mini+ 430',
  'VCTE Stiffness & CAP Fat Assessment',
  'NON-Invasive • Precise & Reliable',
  'Near Khullar Dental, Phase 11, Mohali',
  'WhatsApp & Call: +91 84276 43831',
];

export const SiteHeader: React.FC<SiteHeaderProps> = ({ initialPath }) => {
  const [currentPath, setCurrentPath] = useState(normalizePathname(initialPath));
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sync = () => {
      setCurrentPath(normalizePathname(window.location.pathname));
      setMenuOpen(false);
    };
    const onScroll = () => setScrolled(window.scrollY > 24);
    sync();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('astro:page-load', sync);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('astro:page-load', sync);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const openBooking = () => {
    setMenuOpen(false);
    window.dispatchEvent(new CustomEvent('tfd:open-booking', { detail: { source: 'Header' } }));
  };

  const isActive = (href: string) => {
    const target = normalizePathname(href);
    if (target === '/') return currentPath === '/';
    return currentPath === target || currentPath.startsWith(target);
  };

  return (
    <>
      {/* Fixed top announcement marquee + solid navbar wrapper (always crisp & visible) */}
      <div
        className="fixed inset-x-0 top-0 z-[90]"
        style={{ transform: 'translateZ(0)', viewTransitionName: 'site-header' }}
      >
        {/* Top bar marquee */}
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Tricity Fibroscan Diagnostic at +91 84276 43831"
          className="marquee-wrap block h-[34px] overflow-hidden bg-[#1D342C] text-[#EFEAE0]"
          style={{ '--marquee-duration': '34s' } as React.CSSProperties}
        >
          <div className="marquee-track flex h-full items-center">
            {[...TOP_MARQUEE_ITEMS, ...TOP_MARQUEE_ITEMS].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="inline-flex items-center whitespace-nowrap px-5 text-[11px] font-semibold uppercase tracking-[0.16em]"
              >
                <span className="mr-5 inline-block h-1.5 w-1.5 rounded-full bg-[#D69A58]" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </a>

        {/* Desktop header — solid warm ivory */}
        <header
          className={`hidden border-b border-[#29483D]/15 lg:block transition-[padding,box-shadow] duration-200 ${
            scrolled
              ? 'py-2.5 shadow-[0_10px_30px_-16px_rgba(29,52,44,0.28)]'
              : 'py-3.5 shadow-[0_4px_18px_-14px_rgba(29,52,44,0.16)]'
          }`}
          style={{ backgroundColor: '#E9E2D5' }}
        >
        <div className="container-editorial flex items-center justify-between gap-4 xl:gap-6">
          <a href={withBase('/')} className="inline-flex shrink-0 items-center gap-3 transition-opacity hover:opacity-90">
            <LogoMark className="h-10 w-10 shrink-0 xl:h-11 xl:w-11" />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-[1.22rem] tracking-[0.04em] text-[#1D342C] xl:text-[1.32rem]">TRICITY</span>
              <span className="mt-1 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#B67B3A] xl:text-[10.5px]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#29483D]" aria-hidden="true"></span>
                Fibroscan Diagnostic
              </span>
            </span>
          </a>

          <nav aria-label="Primary navigation" className="isolate flex items-center gap-0.5 rounded-full border border-[#29483D]/10 bg-[#F4EFE5]/75 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] xl:gap-1">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <a
                  key={item.href}
                  href={withBase(item.href)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative isolate inline-flex items-center whitespace-nowrap rounded-full px-3 py-2 text-[13.5px] tracking-[0.005em] transition-colors xl:px-4 xl:py-2 xl:text-[15px] ${
                    active
                      ? 'font-semibold text-[#F7F3EA]'
                      : 'font-medium text-[#22342B] hover:bg-[#29483D]/10 hover:text-[#0F2B1F]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="desktop-nav-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="pointer-events-none absolute inset-0 z-0 rounded-full bg-[#1D3B2F] shadow-[0_6px_16px_-6px_rgba(21,46,36,0.58)] ring-1 ring-[#D69A58]/60"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 xl:gap-2.5">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-full border border-botanical/22 bg-white/60 px-3.5 text-[13px] font-semibold text-botanical-deep transition hover:bg-white/90 xl:px-4 xl:text-[13.5px]"
            >
              <Phone className="h-3.5 w-3.5 text-champagne-deep" aria-hidden="true" />
              <span>{BUSINESS.phoneShort}</span>
            </a>
            <button
              type="button"
              onClick={openBooking}
              className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-full bg-botanical px-5 text-[12.5px] font-semibold uppercase tracking-[0.1em] text-ivory-light transition hover:bg-botanical-deep active:scale-[0.98] xl:px-6 xl:text-[13px]"
            >
              Book
              <ArrowUpRight className="h-3.5 w-3.5 text-champagne-light" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

        {/* Mobile compact header — solid warm ivory */}
        <header
          className="border-b border-[#29483D]/15 shadow-[0_4px_18px_-14px_rgba(29,52,44,0.18)] lg:hidden"
          style={{
            backgroundColor: '#E9E2D5',
            paddingTop: 'env(safe-area-inset-top, 0px)',
          }}
        >
        <div className="flex h-[62px] items-center justify-between px-4">
          <a href={withBase('/')} className="inline-flex items-center gap-2.5">
            <LogoMark className="h-9 w-9 shrink-0" />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-[1.08rem] tracking-[0.04em] text-[#1D342C]">TRICITY</span>
              <span className="mt-0.5 text-[9.5px] font-bold uppercase tracking-[0.13em] text-[#B67B3A]">
                Fibroscan Diagnostic
              </span>
            </span>
          </a>

          <div className="flex items-center gap-2">
            <a
              href={BUSINESS.phoneHref}
              aria-label={`Call ${BUSINESS.phoneDisplay}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-botanical/20 bg-white/60 text-botanical-deep active:scale-95"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-botanical text-ivory-light active:scale-95"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      </div>

      {/* Mobile full-screen app menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-0 z-[120] flex h-[100dvh] max-h-[100dvh] flex-col overflow-hidden bg-gradient-to-b from-[#173026] via-[#213F33] to-[#13261E] text-ivory-light lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            {/* Ambient champagne glow */}
            <div
              className="pointer-events-none absolute -right-20 top-16 h-64 w-64 rounded-full opacity-20 blur-3xl"
              style={{ background: 'radial-gradient(circle, #D69A58 0%, transparent 70%)' }}
              aria-hidden="true"
            />

            {/* Top brand bar */}
            <div
              className="relative z-10 flex shrink-0 items-center justify-between border-b border-ivory/15 px-5 py-3.5"
              style={{ paddingTop: 'calc(0.9rem + env(safe-area-inset-top, 0px))' }}
            >
              <a href={withBase('/')} onClick={() => setMenuOpen(false)} className="inline-flex items-center gap-2.5">
                <LogoMark className="h-9 w-9 shrink-0" />
                <span className="flex flex-col leading-none">
                  <span className="font-serif text-[1.12rem] font-normal tracking-[0.04em] text-[#F5F1E7]">
                    TRICITY
                  </span>
                  <span className="mt-0.5 text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#E6B982]">
                    Fibroscan Diagnostic
                  </span>
                </span>
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 bg-ivory/10 text-ivory-light transition active:scale-95"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable navigation area */}
            <div className="relative z-10 min-h-0 flex-1 overflow-y-auto px-5 py-5">
              <p className="mb-2 inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#E6B982]">
                <span className="inline-block h-[1.5px] w-5 bg-[#D69A58]" aria-hidden="true" />
                Menu
              </p>

              <ul>
                {NAV_LINKS.map((item, idx) => {
                  const active = isActive(item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 + idx * 0.045, duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <a
                        href={withBase(item.href)}
                        onClick={() => setMenuOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={`flex items-center gap-3.5 border-b border-ivory/12 py-3.5 transition ${
                          active ? 'text-[#F7F3EA]' : 'text-ivory/82 hover:text-[#F7F3EA]'
                        }`}
                      >
                        <span
                          className={`font-serif text-[1.05rem] leading-none tabular-nums ${
                            active ? 'text-[#E6B982]' : 'text-ivory/40'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className={`flex-1 font-serif text-[1.58rem] font-normal leading-tight tracking-[0.005em] ${
                            active ? 'text-[#F7F3EA]' : ''
                          }`}
                        >
                          {item.label}
                        </span>
                        {active ? (
                          <span className="rounded-full bg-[#D69A58]/22 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F3D19E] ring-1 ring-[#D69A58]/50">
                            Current
                          </span>
                        ) : (
                          <ArrowUpRight className="h-[18px] w-[18px] shrink-0 text-[#E6B982]/75" aria-hidden="true" />
                        )}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              {/* Quick subpage links */}
              <div className="mt-5 flex flex-wrap gap-2">
                {MOBILE_QUICK_LINKS.map((q) => (
                  <a
                    key={q.href}
                    href={withBase(q.href)}
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center gap-1 rounded-full border border-ivory/18 bg-ivory/8 px-3.5 py-1.5 text-[12px] font-medium text-ivory/88 transition hover:bg-ivory/15"
                  >
                    {q.label}
                    <ArrowUpRight className="h-3 w-3 text-[#E6B982]" aria-hidden="true" />
                  </a>
                ))}
              </div>

              {/* Compact clinic card for balanced rhythm */}
              <div className="mt-5 rounded-2xl border border-ivory/14 bg-ivory/8 p-4 backdrop-blur-sm">
                <p className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-ivory/85">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E6B982]" aria-hidden="true" />
                  <span>{BUSINESS.address.full}</span>
                </p>
                <a
                  href={BUSINESS.phoneHref}
                  className="mt-2.5 inline-flex items-center gap-2 text-[13px] font-semibold text-[#F3D19E]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Bottom action dock with safe-area breathing room */}
            <div
              className="relative z-10 shrink-0 space-y-2.5 border-t border-ivory/15 bg-[#12241C]/92 px-5 pt-3.5 backdrop-blur-md"
              style={{ paddingBottom: 'calc(1.35rem + env(safe-area-inset-bottom, 0px))' }}
            >
              <button type="button" onClick={openBooking} className="btn-champagne w-full">
                Book Appointment
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-ivory/30 bg-ivory/8 px-4 text-[12.5px] font-semibold uppercase tracking-[0.09em] text-ivory-light transition active:scale-[0.98]"
                >
                  <Phone className="h-4 w-4 text-[#E6B982]" aria-hidden="true" />
                  Call
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-ivory/30 bg-ivory/8 px-4 text-[12.5px] font-semibold uppercase tracking-[0.09em] text-ivory-light transition active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4 text-[#E6B982]" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
