'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Search, ArrowUpRight } from 'lucide-react';
import { BrandInfoText } from '@/components/products/BrandInfoText';
import type { ProductCategory, ProductItem } from '@/lib/cms/types';
import { APPLICATION_RECOMMENDATIONS, type ApplicationKey } from '@/lib/application-recommendations';

export interface EnrichedProduct extends ProductItem {
  imageUrl: string;
}

function RollingProductRow({
  title,
  products,
  categories,
}: {
  title: string;
  products: EnrichedProduct[];
  categories: Array<ProductCategory & { imageUrl: string }>;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const rail = railRef.current;
    if (!rail || products.length < 2) return;
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cycleWidth = () => {
      const cards = rail.querySelectorAll<HTMLElement>('[data-product-card]');
      return cards[products.length]?.offsetLeft - cards[0]?.offsetLeft || 0;
    };
    const resetPosition = () => { rail.scrollLeft = 0; };
    resetPosition();
    const observer = new ResizeObserver(resetPosition);
    observer.observe(rail);
    motionPreference.addEventListener('change', resetPosition);
    const timer = window.setInterval(() => {
      if (motionPreference.matches || document.hidden || rail.parentElement?.matches(':hover') || rail.parentElement?.contains(document.activeElement)) return;
      const width = cycleWidth();
      if (!width) return;
      if (rail.scrollLeft >= width - 1) rail.scrollLeft -= width;
      rail.scrollLeft += 1;
    }, 35);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      motionPreference.removeEventListener('change', resetPosition);
    };
  }, [products.length]);

  if (products.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl sm:text-3xl text-[#494331] mt-0.5">{title}</h3>
        </div>
      </div>

      <div
        ref={railRef}
        data-cursor="DRAG"
        tabIndex={0}
        aria-label={`${title} products`}
        className="flex gap-6 overflow-x-auto no-scrollbar pb-2"
      >
        {(products.length > 1 ? [0, 1, 2, 3, 4] : [1]).flatMap((copy) => products.map((prod) => {
          const cat = categories.find((c) => c.id === prod.categoryId);
          return (
            <div
              key={`${copy}-${prod.id}`}
              data-product-card
              aria-hidden={copy !== 1 ? true : undefined}
              className={`w-[280px] sm:w-[320px] shrink-0 rounded-2xl border border-[#494331]/15 bg-[#EAECE7] overflow-hidden flex flex-col justify-between shadow-sm ${copy !== 1 ? 'motion-reduce:hidden' : ''}`}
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
                  <h4 className="font-display text-2xl text-[#494331] mt-1">{prod.name}</h4>
                  <p className="mt-2 text-sm text-[#222222]/80 line-clamp-2">
                    {copy === 1 ? <BrandInfoText text={prod.shortDescription} /> : prod.shortDescription}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-[#494331]/10">
                <Link
                  href={cat?.slug || '/products/timber-plywood/'}
                  tabIndex={copy !== 1 ? -1 : undefined}
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-[#494331] hover:underline"
                >
                  View Category
                </Link>
                <Link
                  href={`/contact-us/?product=${encodeURIComponent(prod.name)}#enquiry-form`}
                  tabIndex={copy !== 1 ? -1 : undefined}
                  className="inline-flex items-center gap-1 rounded-full bg-[#494331] text-[#DCE0D9] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider hover:bg-[#222222] transition"
                >
                  Enquire <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          );
        }))}
      </div>
    </div>
  );
}

export function ProductCatalogueClient({
  categories,
  products,
  initialApplication,
}: {
  categories: Array<ProductCategory & { imageUrl: string }>;
  products: EnrichedProduct[];
  initialApplication: ApplicationKey | null;
}) {
  const scrollSectionRef = useRef<HTMLDivElement>(null);
  const [activeCatIdx, setActiveCatIdx] = useState(0);

  useEffect(() => {
    const updateActive = () => {
      const cards = Array.from(document.querySelectorAll<HTMLElement>('.catalogue-cat-card'));
      if (cards.length === 0) return;
      const targetY = window.innerHeight * 0.45;
      let bestIdx = 0;
      let bestDist = Infinity;
      cards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - targetY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      setActiveCatIdx(bestIdx);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [application, setApplication] = useState<ApplicationKey | null>(initialApplication);

  const showcaseCategories = (() => {
    const logs = categories.find((category) => category.id === 'cat-round-logs');
    const planks = categories.find((category) => category.id === 'cat-wooden-planks');
    if (!logs || !planks) return categories.map((category) => ({ ...category, links: [category] }));
    return categories.flatMap((category) => {
      if (category.id === planks.id) return [];
      if (category.id === logs.id) return [{
        ...category,
        name: 'Timber (Round Logs & Sawn Sizes)',
        shortDescription: 'Explore carefully selected timber in round logs and sawn sizes for construction, carpentry and furniture.',
        links: [logs, planks],
      }];
      return [{ ...category, links: [category] }];
    });
  })();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (!p.isPublished) return false;
      if (application) {
        const recommended: readonly string[] = APPLICATION_RECOMMENDATIONS[application].species;
        const name = p.name.toLowerCase();
        const matches = recommended.some((term) => term === 'Construction Materials'
          ? p.categoryId === 'cat-construction'
          : name.includes(term.toLowerCase()));
        if (!matches) return false;
      }
      if (selectedCat !== 'all' && p.categoryId !== selectedCat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.applications.some((a) => a.toLowerCase().includes(q))
      );
    });
  }, [products, query, selectedCat, application]);

  const timberAndPlankProducts = filtered.filter(
    (p) => p.categoryId === 'cat-wooden-planks' || p.name.toLowerCase().includes('teak')
  );
  const roundLogProducts = filtered.filter(
    (p) => p.categoryId === 'cat-round-logs' && !p.name.toLowerCase().includes('teak')
  );
  const constructionAndPlywood = filtered.filter(
    (p) => p.categoryId === 'cat-construction' || p.categoryId === 'cat-shuttering-plywood'
  );

  return (
    <div>
      {/* Sticky Editorial Split Showcase */}
      {!application && <div
        ref={scrollSectionRef}
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24"
      >
        {/* Left Sticky Navigation & Narrative */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <p className="label-eyebrow text-[#878472]">
            Material Catalogue · 01 — 0{showcaseCategories.length}
          </p>
          <h2 className="font-display text-section-title mt-3 text-[#494331]">
            Crafted timber &amp; structural materials.
          </h2>
          <p className="mt-4 text-sm text-[#222222]/75 leading-relaxed max-w-md">
            Scroll through our product divisions or select a category below to explore
            species, grades, and bulk supply options.
          </p>

          <div className="mt-8 space-y-1.5 border-l border-[#494331]/20">
            {showcaseCategories.map((cat, idx) => {
              const isActive = activeCatIdx === idx;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    const el = document.getElementById(`cat-card-${cat.id}`);
                    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className={`flex items-center gap-3 text-left text-xs tracking-wider transition-all duration-300 py-2 pl-4 -ml-px border-l-2 w-full ${
                    isActive
                      ? 'border-[#B87333] text-[#222222] font-semibold translate-x-1.5'
                      : 'border-transparent text-[#878472] hover:text-[#494331]'
                  }`}
                >
                  <span className={isActive ? 'text-[#B87333]' : ''}>0{idx + 1}</span>
                  <span>·</span>
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Editorial Product Cards */}
        <div className="lg:col-span-7 space-y-12 sm:space-y-16">
          {showcaseCategories.map((cat, idx) => {
            const isActive = activeCatIdx === idx;
            return (
              <motion.article
                key={cat.id}
                id={`cat-card-${cat.id}`}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`catalogue-cat-card group rounded-2xl overflow-hidden border transition-all duration-500 ${
                  isActive
                    ? 'bg-[#222222] text-[#DCE0D9] border-[#B87333]/55 shadow-[0_24px_54px_-16px_rgba(34,34,34,0.38)] scale-100'
                    : 'bg-[#EAECE7] text-[#222222] border-[#494331]/15 shadow-sm scale-[0.985]'
                }`}
              >
                <div className="block">
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#181818]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cat.imageUrl}
                      alt={cat.name}
                      className={`h-full w-full object-cover transition-all duration-700 group-hover:scale-105 ${
                        isActive ? 'brightness-100' : 'brightness-90'
                      }`}
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-[#222222]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DCE0D9] border border-[#DCE0D9]/15">
                      0{idx + 1} · Category
                    </span>
                  </div>

                  <div className="p-7 sm:p-9 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div>
                      <h3
                        className={`font-display text-3xl sm:text-4xl transition-colors ${
                          isActive ? 'text-[#E09F5A]' : 'text-[#494331]'
                        }`}
                      >
                        {cat.name}
                      </h3>
                      <p
                        className={`mt-2.5 text-sm sm:text-base leading-relaxed max-w-xl ${
                          isActive ? 'text-[#C1BCAC]' : 'text-[#222222]/75'
                        }`}
                      >
                        {cat.shortDescription}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 px-7 pb-7 sm:px-9 sm:pb-9">
                    {cat.links.map((link) => (
                      <Link key={link.id} href={link.slug} className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${isActive ? 'border-[#DCE0D9]/40 text-[#DCE0D9] hover:bg-[#DCE0D9] hover:text-[#222222]' : 'border-[#494331]/30 text-[#494331] hover:bg-[#494331] hover:text-[#DCE0D9]'}`}>
                        {cat.links.length > 1 ? (link.id === 'cat-round-logs' ? 'View Round Logs' : 'View Sawn Sizes') : 'View Category'} <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>}

      {/* Categorized Rolling Material Directory (Teakwood First) */}
      <div id="material-directory" className="scroll-mt-28 border-t border-[#494331]/15 pt-14">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-12">
          <div>
            <p className="label-eyebrow text-[#878472]">Material Directory</p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#494331] mt-1">
              Search &amp; filter all materials
            </h2>
            {application && <p className="mt-2 text-sm text-[#494331]">Showing recommendations for {APPLICATION_RECOMMENDATIONS[application].label}. <button type="button" onClick={() => setApplication(null)} className="font-semibold underline underline-offset-4">Show all products</button></p>}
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

        <div className="space-y-12">
          {filtered.length === 0 && <p className="text-sm text-[#494331]">No products match these filters.</p>}
          <RollingProductRow
            title="Hardwood & Softwood Round Logs"
            products={roundLogProducts}
            categories={categories}
          />
          <RollingProductRow
            title="Teakwood (1st, M & 2nd Grades) & Wooden Planks (Sawn Sizes)"
            products={timberAndPlankProducts}
            categories={categories}
          />
          <RollingProductRow
            title="Construction Materials, Shuttering Plywood & Readyboards"
            products={constructionAndPlywood}
            categories={categories}
          />
        </div>
      </div>
    </div>
  );
}
