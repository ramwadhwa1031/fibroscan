import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GalleryItem } from '@/data/gallery';
import { withBase } from '@/utils/url';

export interface ResolvedGalleryItem extends GalleryItem {
  avifSrcSet: string;
  webpSrcSet: string;
  fallbackSrc: string;
  width: number;
  height: number;
}

interface MasonryGalleryProps {
  items: ResolvedGalleryItem[];
  showFilters?: boolean;
}

const ASPECT_CLASSES: Record<GalleryItem['aspect'], string> = {
  wide: 'aspect-[16/10]',
  landscape: 'aspect-[4/3]',
  portrait: 'aspect-[3/4]',
  square: 'aspect-square',
};

export const MasonryGallery: React.FC<MasonryGalleryProps> = ({ items, showFilters = true }) => {
  const [filter, setFilter] = useState<string>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(items.map((i) => i.category)))],
    [items],
  );

  const filtered = useMemo(
    () => (filter === 'All' ? items : items.filter((i) => i.category === filter)),
    [items, filter],
  );

  const activeItem = selectedIndex !== null ? filtered[selectedIndex] : null;

  const step = (delta: number) => {
    setSelectedIndex((prev) => {
      if (prev === null || filtered.length === 0) return null;
      return (prev + delta + filtered.length) % filtered.length;
    });
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedIndex, filtered.length]);

  return (
    <div>
      {showFilters && (
        <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
          {categories.map((cat) => {
            const active = cat === filter;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedIndex(null);
                  setFilter(cat);
                }}
                className={`rounded-full px-4 py-2 text-[12.5px] font-semibold tracking-[0.04em] transition active:scale-95 ${
                  active
                    ? 'bg-botanical text-ivory-light'
                    : 'border border-botanical/20 text-charcoal-soft hover:border-botanical/45 hover:text-botanical-deep'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {/* Editorial multi-ratio CSS masonry */}
      <div className="columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
        {filtered.map((item, idx) => (
          <motion.figure
            key={item.id}
            layout
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="break-inside-avoid overflow-hidden rounded-[1.5rem] border border-botanical/12 bg-ivory/65 shadow-[0_18px_46px_-28px_rgba(29,52,44,0.28)]"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative block w-full overflow-hidden text-left focus-visible:outline-offset-0"
              aria-label={`View larger photograph: ${item.title}`}
            >
              <div className={`relative w-full overflow-hidden bg-stone/30 ${ASPECT_CLASSES[item.aspect]}`}>
                <picture>
                  <source type="image/avif" srcSet={item.avifSrcSet} sizes="(max-width:768px) 100vw, 440px" />
                  <source type="image/webp" srcSet={item.webpSrcSet} sizes="(max-width:768px) 100vw, 440px" />
                  <img
                    src={withBase(item.fallbackSrc)}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                  />
                </picture>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-botanical-deep/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="pointer-events-none absolute bottom-3.5 right-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-ivory-light/95 text-botanical-deep shadow-md opacity-90 transition duration-300 group-hover:scale-105 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>

            <figcaption className="px-5 py-4">
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-champagne-deep">
                {item.category}
              </span>
              <h3 className="mt-1 font-serif text-[1.28rem] leading-snug text-botanical-deep">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-charcoal-soft">{item.caption}</p>
            </figcaption>
          </motion.figure>
        ))}
      </div>

      {/* Touch-swipe accessible Lightbox */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-[110] flex flex-col justify-between bg-botanical-deep/96 p-4 text-ivory-light backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = e.changedTouches[0].clientX - touchStartX.current;
              if (Math.abs(delta) > 48) {
                step(delta < 0 ? 1 : -1);
              }
              touchStartX.current = null;
            }}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-champagne-light">
                  {activeItem.category} · {selectedIndex + 1} / {filtered.length}
                </p>
                <p className="mt-0.5 font-serif text-xl sm:text-2xl">{activeItem.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close gallery lightbox"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 bg-ivory/10 text-ivory-light transition hover:bg-ivory/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous image"
                className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ivory/25 bg-ivory/10 text-ivory-light transition hover:bg-ivory/20 mr-4"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="max-h-[68dvh] max-w-[960px] overflow-hidden rounded-2xl bg-black/20"
              >
                <picture>
                  <source type="image/avif" srcSet={activeItem.avifSrcSet} sizes="960px" />
                  <source type="image/webp" srcSet={activeItem.webpSrcSet} sizes="960px" />
                  <img
                    src={withBase(activeItem.fallbackSrc)}
                    alt={activeItem.alt}
                    className="max-h-[68dvh] w-auto max-w-full object-contain"
                  />
                </picture>
              </motion.div>

              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next image"
                className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ivory/25 bg-ivory/10 text-ivory-light transition hover:bg-ivory/20 ml-4"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mx-auto max-w-3xl text-center space-y-2 pb-[env(safe-area-inset-bottom,0px)]">
              <p className="text-[14px] leading-relaxed text-ivory/85">{activeItem.caption}</p>
              <p className="text-[12px] text-champagne-light/90">{activeItem.authenticityNote}</p>
              <div className="flex justify-center gap-4 pt-2 sm:hidden">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="inline-flex h-10 items-center gap-1 rounded-full border border-ivory/25 px-4 text-[12px] font-semibold"
                >
                  <ChevronLeft className="h-4 w-4" /> Prev
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="inline-flex h-10 items-center gap-1 rounded-full border border-ivory/25 px-4 text-[12px] font-semibold"
                >
                  Next <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
