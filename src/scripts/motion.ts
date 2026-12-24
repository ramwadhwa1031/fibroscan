import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let gsapContext: gsap.Context | null = null;
let lenisInstance: Lenis | null = null;
let tickerFn: ((time: number) => void) | null = null;
let refreshTimers: number[] = [];

export function setSmoothScrollPaused(paused: boolean) {
  if (!lenisInstance) return;
  if (paused) lenisInstance.stop();
  else lenisInstance.start();
}

export function cleanupMotionSystem() {
  refreshTimers.forEach((id) => window.clearTimeout(id));
  refreshTimers = [];
  if (gsapContext) {
    gsapContext.revert();
    gsapContext = null;
  }
  if (tickerFn) {
    gsap.ticker.remove(tickerFn);
    tickerFn = null;
  }
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
  ScrollTrigger.getAll().forEach((t) => t.kill());
}

/**
 * Reliable bidirectional editorial motion engine:
 * - Lenis smooth scroll synced tightly with GSAP ScrollTrigger
 * - Reveals animate smoothly ONCE to full visibility (never hiding text again on scroll!)
 * - Transform-only scrubbed slides & floating depth move continuously BOTH down and up
 * - Respects prefers-reduced-motion gracefully
 */
export function initMotionSystem() {
  if (typeof window === 'undefined') return;
  cleanupMotionSystem();

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

  if (prefersReduced) {
    revealTargets.forEach((el) => {
      el.classList.add('is-revealed');
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.style.clipPath = 'none';
    });
    return;
  }

  // Smooth inertial scrolling via Lenis coupled tightly to GSAP ticker
  lenisInstance = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.1,
  });
  lenisInstance.on('scroll', ScrollTrigger.update);
  tickerFn = (time: number) => {
    lenisInstance?.raf(time * 1000);
  };
  gsap.ticker.add(tickerFn);
  gsap.ticker.lagSmoothing(0);

  gsapContext = gsap.context(() => {
    // 1. Clean entrance reveals: play once & STAY 100% readable whether scrolling down or up!
    revealTargets.forEach((el) => {
      el.style.transition = 'none';
      const delayMs = Number(el.getAttribute('data-reveal-delay') || 0);
      const isMask = el.getAttribute('data-reveal') === 'mask';

      // If already near/above viewport on load or route return, show immediately
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        gsap.set(el, { opacity: 1, y: 0, scale: 1, clipPath: 'none' });
        el.classList.add('is-revealed');
        return;
      }

      gsap.fromTo(
        el,
        isMask ? { opacity: 0.08, y: 26, scale: 0.97 } : { opacity: 0.08, y: 22 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: isMask ? 0.72 : 0.6,
          delay: delayMs / 1000,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            once: true,
            invalidateOnRefresh: true,
          },
          onStart: () => el.classList.add('is-revealed'),
        },
      );
    });

    // 2. Bidirectional horizontal glides driven by scroll progress (transform-only: ALWAYS 100% visible!)
    document.querySelectorAll<HTMLElement>('[data-scroll-slide]').forEach((el) => {
      el.style.transition = 'none';
      const dir = el.getAttribute('data-scroll-slide') === 'right' ? 30 : -30;
      gsap.fromTo(
        el,
        { x: dir },
        {
          x: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 98%',
            end: 'top 56%',
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        },
      );
    });

    // 3. Continuous vertical floating depth on cards/images (moves BOTH scrolling down & up!)
    document.querySelectorAll<HTMLElement>('[data-scroll-float]').forEach((el) => {
      const dist = Number(el.getAttribute('data-scroll-float') || 22);
      gsap.fromTo(
        el,
        { y: dist },
        {
          y: -dist,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        },
      );
    });

    // 4. Parallax layers on background plates
    document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((node) => {
      const shift = Number(node.getAttribute('data-parallax') || 42);
      gsap.fromTo(
        node,
        { yPercent: -shift * 0.14, scale: 1.04 },
        {
          yPercent: shift * 0.14,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: node.parentElement || node,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        },
      );
    });
  });

  // Safety net: ensure all triggers recalculate accurately after pinned sections & images settle
  requestAnimationFrame(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  refreshTimers.push(window.setTimeout(() => ScrollTrigger.refresh(), 350));
  refreshTimers.push(window.setTimeout(() => ScrollTrigger.refresh(), 1000));
}
