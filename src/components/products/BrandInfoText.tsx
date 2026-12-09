'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight } from 'lucide-react';

export interface PlywoodBrandInfo {
  key: string;
  name: string;
  description: string;
}

export const PLYWOOD_BRANDS: PlywoodBrandInfo[] = [
  {
    key: 'red-tag',
    name: 'Red Tag',
    description:
      'Red Tag plywood is built for everyday interiors, with a strong, evenly bonded core that holds up well to daily wear. A smooth surface makes it easy to laminate, polish or veneer for wardrobes, shutters and furniture.',
  },
  {
    key: 'mine-gold',
    name: 'Mine Gold',
    description:
      'Mine Gold plywood combines a solid, durable core with a refined finish, making it a dependable choice for long-lasting furniture and modular interiors. Its firm screw-holding strength and resistance to warping keep your work looking good for years.',
  },
  {
    key: 'magnus',
    name: 'Magnus',
    description:
      'Magnus plywood is made for projects where strength and consistency matter, offering a stable build that resists bending and cracking. It\'s well suited to kitchens, cabinets and heavy-use furniture where reliability counts.',
  },
  {
    key: 'k-board',
    name: 'K Board - Glowz',
    description:
      'K Board - Glowz boards come with a high-shine, smooth finish that gives interiors a sleek, modern look straight out of the box. Easy to clean and scratch-resistant, they\'re ideal for wardrobes, kitchen shutters and decorative panels.',
  },
];

function matchBrand(token: string): PlywoodBrandInfo | undefined {
  const lower = token.toLowerCase();
  if (lower.includes('red tag')) return PLYWOOD_BRANDS[0];
  if (lower.includes('mine gold')) return PLYWOOD_BRANDS[1];
  if (lower.includes('magnus')) return PLYWOOD_BRANDS[2];
  if (lower.includes('k board')) return PLYWOOD_BRANDS[3];
  return undefined;
}

export function BrandDetailModal({
  brand,
  imageUrl,
  onClose,
}: {
  brand: PlywoodBrandInfo | null;
  imageUrl?: string;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!brand) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [brand, onClose]);

  return (
    <AnimatePresence>
      {brand && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={brand.name}
          className="fixed inset-0 z-[950] flex items-center justify-center bg-[#222222]/80 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl border border-[#D99455]/50 bg-[#222222] text-[#DCE0D9] overflow-hidden shadow-2xl"
          >
            {imageUrl && (
              <div className="relative aspect-[16/9] w-full bg-[#181818] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageUrl}
                  alt={brand.name}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close brand details"
                  className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#222222]/80 border border-[#DCE0D9]/25 text-[#DCE0D9] hover:bg-[#222222] transition"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            <div className="p-7 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E09F5A]">
                    Brand Information
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl text-[#DCE0D9] mt-1">
                    {brand.name}
                  </h3>
                </div>
                {!imageUrl && (
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close brand details"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE0D9]/25 text-[#DCE0D9] hover:bg-[#DCE0D9]/10 transition"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <p className="mt-4 pt-4 border-t border-[#DCE0D9]/15 text-sm sm:text-base text-[#C1BCAC] leading-relaxed">
                {brand.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/contact-us/?category=${encodeURIComponent('Shuttering Plywood & Readyboards')}&product=${encodeURIComponent(brand.name)}#enquiry-form`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#DCE0D9] text-[#222222] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#E09F5A] transition"
                >
                  Enquire for {brand.name} <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs uppercase tracking-wider text-[#878472] hover:text-[#DCE0D9]"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const BRAND_REGEX = /(Red Tag|Mine Gold|Magnus|K Board\s*(?:-?\s*Glowz|\(Gloss\))?)/gi;

export function BrandInfoText({
  text,
  brandImageUrls = {},
}: {
  text: string;
  brandImageUrls?: Record<string, string>;
}) {
  const [activeBrand, setActiveBrand] = useState<PlywoodBrandInfo | null>(null);
  const parts = text.split(BRAND_REGEX);

  return (
    <>
      <span>
        {parts.map((part, i) => {
          const brand = matchBrand(part);
          if (!brand) return <span key={i}>{part}</span>;
          return (
            <button
              key={i}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveBrand(brand);
              }}
              className="inline font-semibold text-[#B87333] underline decoration-[#B87333]/60 underline-offset-4 hover:text-[#494331] transition-colors cursor-pointer"
              title={`Click to view ${brand.name} details`}
            >
              {part}
            </button>
          );
        })}
      </span>
      <BrandDetailModal
        brand={activeBrand}
        imageUrl={activeBrand ? brandImageUrls[activeBrand.key] : undefined}
        onClose={() => setActiveBrand(null)}
      />
    </>
  );
}

export function BrandCardsGrid({
  brandImageUrls = {},
}: {
  brandImageUrls?: Record<string, string>;
}) {
  const [activeBrand, setActiveBrand] = useState<PlywoodBrandInfo | null>(null);

  return (
    <>
      <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm font-medium text-[#494331]">
        {PLYWOOD_BRANDS.map((b, idx) => (
          <li key={b.key}>
            <button
              type="button"
              onClick={() => setActiveBrand(b)}
              className="w-full text-left rounded-sm border border-[#494331]/20 bg-[#EAECE7] px-4 py-3 flex items-center justify-between gap-2 hover:border-[#B87333] hover:bg-[#DCE0D9] transition group"
            >
              <span>
                {idx + 1}. {b.name}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#B87333] group-hover:underline">
                View Info
              </span>
            </button>
          </li>
        ))}
      </ol>
      <BrandDetailModal
        brand={activeBrand}
        imageUrl={activeBrand ? brandImageUrls[activeBrand.key] : undefined}
        onClose={() => setActiveBrand(null)}
      />
    </>
  );
}
