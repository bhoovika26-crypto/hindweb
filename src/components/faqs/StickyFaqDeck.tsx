'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { FaqItem } from '@/lib/cms/types';

export function StickyFaqDeck({ faqs }: { faqs: FaqItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(() => new Set());
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let lastY = window.scrollY;

    const updateRevealed = () => {
      const container = containerRef.current;
      if (!container) return;
      const currentY = window.scrollY;
      const scrollingUp = currentY < lastY;
      lastY = currentY;

      const cards = Array.from(container.querySelectorAll<HTMLElement>('[data-faq-id]'));
      const openThreshold = window.innerHeight * 0.72;
      const closeThreshold = window.innerHeight * 0.58;
      const atBottom =
        currentY + window.innerHeight >= document.documentElement.scrollHeight - 40;

      setRevealedIds((prev) => {
        const next = new Set(prev);
        let changed = false;
        for (const card of cards) {
          const id = card.dataset.faqId;
          if (!id) continue;
          const rect = card.getBoundingClientRect();

          if (scrollingUp) {
            if (rect.top > closeThreshold && next.has(id)) {
              next.delete(id);
              changed = true;
            }
          } else {
            if ((atBottom || rect.top <= openThreshold) && !next.has(id)) {
              next.add(id);
              changed = true;
            }
          }
        }
        return changed ? next : prev;
      });
    };

    updateRevealed();
    window.addEventListener('scroll', updateRevealed, { passive: true });
    window.addEventListener('resize', updateRevealed, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateRevealed);
      window.removeEventListener('resize', updateRevealed);
    };
  }, [faqs]);

  const toggleCard = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div ref={containerRef} className="relative space-y-6 pb-6">
      {faqs.map((faq, idx) => {
        const isRevealed = revealedIds.has(faq.id);
        return (
          <motion.article
            key={faq.id}
            data-faq-id={faq.id}
            initial={{ opacity: 0.6, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: reducedMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => toggleCard(faq.id)}
            role="button"
            tabIndex={0}
            aria-expanded={isRevealed}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                toggleCard(faq.id);
              }
            }}
            className={`cursor-pointer rounded-none border p-7 sm:p-10 transition-colors duration-700 ${isRevealed
              ? 'bg-[#222222] border-[#D99455]/55 shadow-[0_18px_42px_-16px_rgba(34,34,34,0.45)]'
              : 'bg-[#EAECE7] border-[#494331]/15 shadow-sm hover:border-[#B87333]/40'
              }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">
              <div className="md:col-span-2 flex items-center gap-3">
                <span
                  className={`font-display text-3xl sm:text-4xl font-light transition-colors duration-300 ${isRevealed ? 'text-[#E09F5A]' : 'text-[#878472]'
                    }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span
                  className={`hidden md:block h-px flex-1 transition-colors duration-300 ${isRevealed ? 'bg-[#E09F5A]/45' : 'bg-[#494331]/15'
                    }`}
                />
              </div>

              <div className="md:col-span-10">
                <h3
                  className={`font-display text-2xl sm:text-4xl leading-snug transition-colors duration-300 ${isRevealed ? 'text-[#E09F5A]' : 'text-[#B87333]/80'
                    }`}
                >
                  {faq.question}
                </h3>

                    <motion.div
                      initial={false}
                      animate={{ opacity: isRevealed ? 1 : 0, y: isRevealed || reducedMotion ? 0 : 12 }}
                      transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
                      aria-hidden={!isRevealed}
                      className="overflow-hidden"
                    >
                      <p className="mt-5 pt-5 text-base sm:text-lg text-[#DCE0D9]/90 leading-relaxed border-t border-[#DCE0D9]/12">
                        {faq.answer}
                      </p>
                    </motion.div>
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
