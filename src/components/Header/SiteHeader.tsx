import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from 'lucide-react';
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
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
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

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[95] flex flex-col bg-botanical text-ivory-light lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="flex h-[62px] items-center justify-between border-b border-ivory/15 px-5" style={{ marginTop: 'env(safe-area-inset-top, 0px)' }}>
              <span className="font-serif text-lg tracking-[0.04em]">TRICITY</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 bg-ivory/10 text-ivory-light"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ul className="flex-1 space-y-2 overflow-y-auto px-5 py-8">
              {NAV_LINKS.map((item, idx) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + idx * 0.05, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={withBase(item.href)}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between border-b border-ivory/12 py-4 font-serif text-[1.75rem] leading-tight text-ivory-light"
                  >
                    {item.label}
                    <ArrowUpRight className="h-5 w-5 text-champagne-light" aria-hidden="true" />
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="space-y-2.5 border-t border-ivory/15 px-5 pt-4" style={{ paddingBottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))' }}>
              <button type="button" onClick={openBooking} className="btn-champagne w-full">
                Book Appointment
              </button>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light w-full"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
