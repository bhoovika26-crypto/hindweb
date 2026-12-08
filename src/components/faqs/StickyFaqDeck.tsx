'use client';

import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  AnimatePresence,
  type MotionValue,
} from 'motion/react';
import type { FaqItem } from '@/lib/cms/types';

function StickyFaqCard({
  faq,
  index,
  total,
  isActive,
  onSelect,
  progress,
}: {
  faq: FaqItem;
  index: number;
  total: number;
  isActive: boolean;
  onSelect: () => void;
  progress: MotionValue<number>;
}) {
  const rangeStart = total > 1 ? index / total : 0;
  const targetScale = 1 - Math.min(0.05, (total - 1 - index) * 0.015);
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div
      className="sticky"
      style={{
        top: `calc(6rem + ${Math.min(index, 5) * 1.5}rem)`,
        zIndex: index + 1,
      }}
    >
      <motion.article
        style={{ scale }}
        onClick={onSelect}
        className={`origin-top cursor-pointer rounded-2xl border p-10 sm:p-14 min-h-[18rem] sm:min-h-[22rem] flex flex-col justify-center transition-all duration-500 ${
          isActive
            ? 'bg-[#222222] border-[#D99455]/70 shadow-[0_24px_56px_-14px_rgba(34,34,34,0.58)]'
            : 'bg-[#3D382B] border-[#C1BCAC]/15 shadow-md hover:bg-[#494331]'
        }`}
      >
        <div className="flex items-baseline gap-5">
          <span
            className={`text-sm font-semibold tracking-[0.22em] shrink-0 transition-colors duration-300 ${
              isActive ? 'text-[#C1BCAC]' : 'text-[#C1BCAC]/50'
            }`}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3
            className={`font-display text-3xl sm:text-5xl leading-tight transition-colors duration-300 ${
              isActive ? 'text-[#E09F5A]' : 'text-[#E09F5A]/55'
            }`}
          >
            {faq.question}
          </h3>
        </div>

        <AnimatePresence initial={false}>
          {isActive && (
            <motion.div
              key="answer"
              initial={{ height: 0, opacity: 0, y: 10 }}
              animate={{ height: 'auto', opacity: 1, y: 0 }}
              exit={{ height: 0, opacity: 0, y: -4 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <p className="mt-7 pt-7 pl-9 pr-4 text-base sm:text-xl text-[#DCE0D9]/92 leading-relaxed border-t border-[#DCE0D9]/15">
                {faq.answer}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.article>
    </div>
  );
}

export function StickyFaqDeck({ faqs }: { faqs: FaqItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 65%', 'end 75%'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (faqs.length === 0) return;
    const next = Math.min(faqs.length - 1, Math.max(0, Math.floor(latest * faqs.length)));
    setActiveIndex(next);
  });

  return (
    <div ref={containerRef} className="relative space-y-12 sm:space-y-16 pb-12">
      {faqs.map((faq, idx) => (
        <StickyFaqCard
          key={faq.id}
          faq={faq}
          index={idx}
          total={faqs.length}
          isActive={activeIndex === idx}
          onSelect={() => setActiveIndex(idx)}
          progress={scrollYProgress}
        />
      ))}
    </div>
  );
}
