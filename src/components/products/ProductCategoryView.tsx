'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ImageLightbox, type LightboxImage } from '@/components/public/ImageLightbox';
import type { ProductItem } from '@/lib/cms/types';

export interface ProductWithMedia extends ProductItem {
  imageUrl: string;
  altText: string;
}

export function ProductCategoryView({
  products,
  categoryName,
  grainUrl,
}: {
  products: ProductWithMedia[];
  categoryName: string;
  grainUrl?: string;
}) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const galleryImages: LightboxImage[] = products.map((p) => ({
    url: p.imageUrl,
    title: p.name,
    caption: p.shortDescription,
    alt: p.altText,
  }));

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {products.map((prod, idx) => (
          <article
            key={prod.id}
            className="rounded-sm border border-[#494331]/15 bg-[#EAECE7] overflow-hidden flex flex-col justify-between"
          >
            <div>
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                data-cursor="VIEW"
                className="block w-full aspect-[16/11] overflow-hidden bg-[#222222] text-left"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={prod.imageUrl}
                  alt={prod.altText}
                  loading="lazy"
                  className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </button>

              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#878472]">
                    {categoryName}
                  </span>
                  {!prod.isAvailable && (
                    <span className="rounded-full bg-[#494331]/10 px-3 py-0.5 text-[10px] uppercase tracking-wider text-[#494331]">
                      Contact for Stock
                    </span>
                  )}
                </div>

                <h2 className="font-display text-3xl text-[#494331] mt-2">{prod.name}</h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#222222]/85 leading-relaxed">
                  {prod.shortDescription}
                </p>

                {prod.applications.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {prod.applications.map((app) => (
                      <span
                        key={app}
                        className="rounded-sm border border-[#494331]/20 bg-[#DCE0D9] px-2.5 py-1 text-[11px] font-medium text-[#494331]"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                )}

                {prod.grades.length > 0 && (
                  <div className="mt-6 overflow-x-auto">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#878472] mb-2">
                      Teakwood Grades (Illustrative reference)
                    </p>
                    <table className="w-full text-left text-xs border border-[#494331]/20">
                      <thead className="bg-[#494331] text-[#DCE0D9]">
                        <tr>
                          <th className="px-3 py-2 font-semibold uppercase tracking-wider">Teak Grade</th>
                          <th className="px-3 py-2 font-semibold uppercase tracking-wider">Best For</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#494331]/15 bg-[#DCE0D9]/60">
                        {prod.grades.map((g) => (
                          <tr key={g.grade}>
                            <td className="px-3 py-2 font-semibold text-[#494331]">{g.grade}</td>
                            <td className="px-3 py-2 text-[#222222]/85">{g.bestFor}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>

            <div className="px-6 sm:px-7 py-4 border-t border-[#494331]/12 flex items-center justify-between gap-3">
              <span className="text-xs text-[#878472]">Retail &amp; Bulk Supply</span>
              <Link
                href={`/contact-us/?category=${encodeURIComponent(categoryName)}&product=${encodeURIComponent(prod.name)}#enquiry-form`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#494331] text-[#DCE0D9] px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#222222] transition"
              >
                Enquire Now <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {grainUrl && (
        <div className="rounded-sm border border-[#494331]/15 bg-[#222222] text-[#DCE0D9] p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 aspect-[16/10] overflow-hidden rounded-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={grainUrl} alt="Natural timber grain close-up" className="h-full w-full object-cover" />
          </div>
          <div className="md:col-span-7">
            <p className="label-eyebrow text-[#878472]">Custom Sizing &amp; Sawmill Inspection</p>
            <h3 className="font-display text-3xl sm:text-4xl mt-2">
              Need custom sizes or want to inspect stock in person?
            </h3>
            <p className="mt-3 text-sm text-[#C1BCAC] leading-relaxed">
              Visit our Mysuru saw mill to inspect timber stock in person, or share your cutting
              list for wholesale and retail pricing. Note: initial photographs are illustrative
              until actual yard stock photos are uploaded.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact-us/#enquiry-form"
                className="inline-flex items-center gap-2 rounded-full bg-[#DCE0D9] text-[#222222] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
              >
                Request Custom Quote <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      <ImageLightbox
        images={galleryImages}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(next) => setLightboxIdx(next)}
      />
    </div>
  );
}
