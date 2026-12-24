import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

interface FAQAccordionProps {
  items: AccordionItem[];
  showFilters?: boolean;
  defaultOpenFirst?: boolean;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({
  items,
  showFilters = false,
  defaultOpenFirst = true,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [openId, setOpenId] = useState<string | null>(defaultOpenFirst && items[0] ? items[0].id : null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((i) => i.category).filter(Boolean))) as string[];
    return ['All', ...unique];
  }, [items]);

  const filtered = useMemo(() => {
    if (!showFilters || activeCategory === 'All') return items;
    return items.filter((i) => i.category === activeCategory);
  }, [items, showFilters, activeCategory]);

  return (
    <div>
      {showFilters && categories.length > 2 && (
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter questions">
          {categories.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-[12.5px] font-semibold tracking-[0.04em] transition active:scale-95 ${
                  active
                    ? 'bg-botanical text-ivory-light'
                    : 'border border-botanical/20 bg-transparent text-charcoal-soft hover:border-botanical/45 hover:text-botanical-deep'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      <div className="divide-y divide-botanical/14 border-y border-botanical/14">
        {filtered.map((item, idx) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="group">
              <button
                type="button"
                id={`faq-trigger-${item.id}`}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-start justify-between gap-5 py-6 text-left transition-colors hover:text-botanical-deep sm:py-7"
              >
                <span className="flex items-baseline gap-4">
                  <span className="hidden font-sans text-[11px] font-semibold tracking-[0.16em] text-champagne-deep sm:inline">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-serif text-[1.28rem] leading-[1.28] text-botanical-deep sm:text-[1.48rem]">
                    {item.question}
                  </span>
                </span>
                <span
                  className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                    isOpen
                      ? 'border-botanical bg-botanical text-ivory-light'
                      : 'border-botanical/22 text-botanical-deep group-hover:border-botanical'
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${item.id}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-7 pr-8 sm:pl-9 text-[15.5px] leading-[1.78] text-charcoal-soft">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};
