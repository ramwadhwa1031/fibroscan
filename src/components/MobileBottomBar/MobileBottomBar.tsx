import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, CalendarPlus, Home, Phone } from 'lucide-react';
import { BUSINESS } from '@/data/business';
import { normalizePathname, withBase } from '@/utils/url';

interface MobileBottomBarProps {
  initialPath: string;
}

/**
 * Floating phone bottom bar with exact 4 actions: Home, Test, Book, Call.
 */
export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({ initialPath }) => {
  const [currentPath, setCurrentPath] = useState(normalizePathname(initialPath));

  useEffect(() => {
    const sync = () => setCurrentPath(normalizePathname(window.location.pathname));
    sync();
    document.addEventListener('astro:page-load', sync);
    return () => document.removeEventListener('astro:page-load', sync);
  }, []);

  const homeActive = currentPath === '/';
  const testActive = currentPath.startsWith('/fibroscan-test-in-mohali') || currentPath.startsWith('/about-fibroscan');

  const openBooking = () => {
    window.dispatchEvent(new CustomEvent('tfd:open-booking', { detail: { source: 'Mobile Bar' } }));
  };

  return (
    <nav
      aria-label="Mobile navigation"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-3 lg:hidden"
      style={{
        paddingBottom: 'calc(0.6rem + env(safe-area-inset-bottom, 0px))',
        viewTransitionName: 'mobile-bar',
      }}
    >
      <div className="pointer-events-auto mx-auto grid h-[66px] max-w-[420px] grid-cols-4 items-center gap-1 rounded-[1.5rem] border border-ivory/25 bg-botanical/96 px-2 text-ivory-light shadow-nav-float backdrop-blur-xl">
        <a
          href={withBase('/')}
          aria-current={homeActive ? 'page' : undefined}
          className="relative flex flex-col items-center justify-center gap-0.5 rounded-2xl py-2 text-[11px] font-medium transition active:scale-95"
        >
          {homeActive && (
            <motion.span
              layoutId="mobile-tab-pill"
              className="absolute inset-0 rounded-2xl bg-ivory/14"
              transition={{ type: 'spring', stiffness: 450, damping: 34 }}
            />
          )}
          <Home className={`relative h-[18px] w-[18px] ${homeActive ? 'text-champagne-light' : 'text-ivory/75'}`} aria-hidden="true" />
          <span className={`relative ${homeActive ? 'font-semibold text-ivory-light' : 'text-ivory/75'}`}>Home</span>
        </a>

        <a
          href={withBase('/fibroscan-test-in-mohali/')}
          aria-current={testActive ? 'page' : undefined}
          className="relative flex flex-col items-center justify-center gap-0.5 rounded-2xl py-2 text-[11px] font-medium transition active:scale-95"
        >
          {testActive && (
            <motion.span
              layoutId="mobile-tab-pill"
              className="absolute inset-0 rounded-2xl bg-ivory/14"
              transition={{ type: 'spring', stiffness: 450, damping: 34 }}
            />
          )}
          <Activity className={`relative h-[18px] w-[18px] ${testActive ? 'text-champagne-light' : 'text-ivory/75'}`} aria-hidden="true" />
          <span className={`relative ${testActive ? 'font-semibold text-ivory-light' : 'text-ivory/75'}`}>Test</span>
        </a>

        <button
          type="button"
          onClick={openBooking}
          className="flex flex-col items-center justify-center gap-0.5 rounded-2xl bg-champagne py-2 text-[11px] font-bold text-botanical-deep shadow-sm transition active:scale-95"
        >
          <CalendarPlus className="h-[18px] w-[18px]" strokeWidth={2.2} aria-hidden="true" />
          <span>Book</span>
        </button>

        <a
          href={BUSINESS.phoneHref}
          className="flex flex-col items-center justify-center gap-0.5 rounded-2xl py-2 text-[11px] font-medium text-ivory/85 transition active:scale-95 hover:text-ivory-light"
        >
          <Phone className="h-[18px] w-[18px] text-champagne-light" aria-hidden="true" />
          <span>Call</span>
        </a>
      </div>
    </nav>
  );
};
