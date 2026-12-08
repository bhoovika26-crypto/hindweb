'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'motion/react';
import { Search, ArrowUpRight } from 'lucide-react';
import type { ProductCategory, ProductItem } from '@/lib/cms/types';

export interface EnrichedProduct extends ProductItem {
  imageUrl: string;
}

export function ProductCatalogueClient({
  categories,
  products,
}: {
  categories: Array<ProductCategory & { imageUrl: string }>;
  products: EnrichedProduct[];
}) {
  const scrollSectionRef = useRef<HTMLDivElement>(null);
  const [activeCatIdx, setActiveCatIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: scrollSectionRef,
    offset: ['start 65%', 'end 75%'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (categories.length === 0) return;
    const next = Math.min(categories.length - 1, Math.max(0, Math.floor(latest * categories.length)));
    setActiveCatIdx(next);
  });

  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (!p.isPublished) return false;
      if (selectedCat !== 'all' && p.categoryId !== selectedCat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.applications.some((a) => a.toLowerCase().includes(q))
      );
    });
  }, [products, query, selectedCat]);

  return (
    <div>
      {/* Scroll-Driven 4-Product Category Showcase */}
      <div ref={scrollSectionRef} className="relative space-y-12 sm:space-y-16 mb-24">
        {categories.map((cat, idx) => {
          const isActive = activeCatIdx === idx;
          const isReversed = idx % 2 === 1;
          return (
            <motion.article
              key={cat.id}
              initial={{ opacity: 0.42, y: 36, scale: 0.97 }}
              whileInView={{ opacity: isActive ? 1 : 0.45, y: 0, scale: isActive ? 1 : 0.97 }}
              animate={{
                opacity: isActive ? 1 : 0.42,
                scale: isActive ? 1 : 0.97,
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setActiveCatIdx(idx)}
              className={`rounded-2xl border transition-all duration-500 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center cursor-pointer ${
                isActive
                  ? 'bg-[#222222] text-[#DCE0D9] border-[#D99455]/60 shadow-2xl'
                  : 'bg-[#494331]/85 text-[#DCE0D9]/75 border-[#C1BCAC]/15 shadow-md'
              }`}
            >
              <div
                className={`lg:col-span-6 aspect-[16/10] overflow-hidden bg-[#181818] ${
                  isReversed ? 'lg:order-2' : ''
                }`}
              >
                <motion.img
                  src={cat.imageUrl}
                  alt={cat.name}
                  animate={{
                    scale: isActive ? 1.04 : 1,
                    filter: isActive ? 'brightness(1)' : 'brightness(0.72)',
                  }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className={`lg:col-span-6 p-7 sm:p-10 ${isReversed ? 'lg:order-1' : ''}`}>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E09F5A]">
                    Product 0{idx + 1} / 0{categories.length}
                  </span>
                </div>

                <h2 className="font-display text-3xl sm:text-5xl text-[#DCE0D9] mt-3">
                  {cat.name}
                </h2>

                <AnimatePresence initial={false}>
                  <motion.div
                    initial={false}
                    animate={{ opacity: isActive ? 1 : 0.75, y: isActive ? 0 : 4 }}
                    transition={{ duration: 0.35 }}
                  >
                    <p className="mt-4 text-sm sm:text-base text-[#C1BCAC] leading-relaxed">
                      {cat.shortDescription}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href={cat.slug}
                    data-cursor="EXPLORE"
                    className="inline-flex items-center gap-2 rounded-full bg-[#DCE0D9] text-[#222222] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#E09F5A] transition"
                  >
                    Explore {cat.name} <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Filter & Search Across Full Material Catalogue */}
      <div className="border-t border-[#494331]/15 pt-14">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div>
            <p className="label-eyebrow text-[#878472]">Material Directory</p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#494331] mt-1">
              Search &amp; filter all materials
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="h-4 w-4 text-[#878472] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search teak, planks, jacks..."
                className="w-full sm:w-64 rounded-full border border-[#494331]/25 bg-[#EAECE7] pl-10 pr-4 py-2 text-sm text-[#222222] focus:outline-none focus:border-[#494331]"
              />
            </div>
            <select
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              aria-label="Filter by category"
              className="rounded-full border border-[#494331]/25 bg-[#EAECE7] px-4 py-2 text-sm text-[#222222] focus:outline-none focus:border-[#494331]"
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((prod) => {
            const cat = categories.find((c) => c.id === prod.categoryId);
            return (
              <div
                key={prod.id}
                className="rounded-2xl border border-[#494331]/15 bg-[#EAECE7] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/11] overflow-hidden bg-[#222222]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={prod.imageUrl}
                      alt={prod.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#878472]">
                      {cat?.name}
                    </p>
                    <h3 className="font-display text-2xl text-[#494331] mt-1">{prod.name}</h3>
                    <p className="mt-2 text-sm text-[#222222]/80">{prod.shortDescription}</p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-[#494331]/10">
                  <Link
                    href={cat?.slug || '/products/timber-plywood/'}
                    className="text-xs font-semibold uppercase tracking-[0.14em] text-[#494331] hover:underline"
                  >
                    View Category
                  </Link>
                  <Link
                    href={`/contact-us/?product=${encodeURIComponent(prod.name)}#enquiry-form`}
                    className="inline-flex items-center gap-1 rounded-full bg-[#494331] text-[#DCE0D9] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider hover:bg-[#222222] transition"
                  >
                    Enquire <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
