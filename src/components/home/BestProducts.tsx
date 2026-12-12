'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

type ShowcaseItem = { id: string; title: string; description: string; href: string; imageUrl: string; alt: string };

export function BestProducts({ heading, subheading, items }: { heading: string; subheading: string; items: ShowcaseItem[] }) {
  const track = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const container = track.current;
    if (!container || items.length < 2) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cycleWidth = () => {
      const cards = container.querySelectorAll<HTMLElement>('[data-product-card]');
      return cards[items.length]?.offsetLeft - cards[0]?.offsetLeft || 0;
    };
    const resetPosition = () => {
      container.scrollLeft = 0;
    };
    resetPosition();
    const resizeObserver = new ResizeObserver(resetPosition);
    resizeObserver.observe(container);
    reducedMotion.addEventListener('change', resetPosition);
    const timer = window.setInterval(() => {
      if (reducedMotion.matches || document.hidden || section.current?.matches(':hover') || section.current?.contains(document.activeElement)) return;
      const width = cycleWidth();
      if (!width) return;
      if (container.scrollLeft >= width - 1) container.scrollLeft -= width;
      container.scrollLeft += 1;
    }, 35);
    return () => {
      window.clearInterval(timer);
      resizeObserver.disconnect();
      reducedMotion.removeEventListener('change', resetPosition);
    };
  }, [items.length]);

  return (
    <section ref={section} className="bg-[#DCE0D9] text-[#222222] py-20 sm:py-28 border-t border-[#494331]/12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="label-eyebrow text-[#878472]">Our Best Products</p>
            <h2 className="font-display text-section-title mt-3 text-[#494331]">{heading}</h2>
            {subheading && <p className="mt-4 max-w-xl text-sm text-[#222222]/75">{subheading}</p>}
          </div>
        </div>
        <div ref={track} tabIndex={0} aria-label="Best products, scroll to see more" className="flex gap-6 overflow-x-auto no-scrollbar pb-5">
          {(items.length > 1 ? [0, 1, 2, 3, 4] : [1]).flatMap((copy) => items.map((item) => (
            <Link key={`${copy}-${item.id}`} href={item.href} data-product-card aria-hidden={copy !== 1 ? true : undefined} tabIndex={copy !== 1 ? -1 : undefined} className={`group flex w-[82%] sm:w-[46%] lg:w-[31%] shrink-0 flex-col overflow-hidden rounded-sm border border-[#494331]/15 bg-[#EAECE7] ${copy !== 1 ? 'motion-reduce:hidden' : ''}`}>
              <div className="aspect-[4/3] overflow-hidden bg-[#C1BCAC]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.imageUrl} alt={item.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-3xl text-[#494331]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#222222]/75">{item.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#494331]">Explore <ArrowUpRight className="h-4 w-4" /></span>
              </div>
            </Link>
          )))}
        </div>
      </div>
    </section>
  );
}
