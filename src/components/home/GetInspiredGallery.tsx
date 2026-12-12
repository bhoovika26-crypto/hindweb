'use client';

import { useState } from 'react';
import { ImageLightbox, type LightboxImage } from '@/components/public/ImageLightbox';
import { ScrollReveal } from './ScrollReveal';

export interface InspiredItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  alt: string;
  gallery?: LightboxImage[];
}

export function GetInspiredGallery({
  eyebrow,
  heading,
  items,
}: {
  eyebrow: string;
  heading: string;
  items: InspiredItem[];
}) {
  const [lightboxState, setLightboxState] = useState<{
    images: LightboxImage[];
    index: number;
  } | null>(null);

  const getItemGallery = (item: InspiredItem): LightboxImage[] => {
    if (item.gallery && item.gallery.length > 0) return item.gallery;
    return [
      {
        url: item.imageUrl,
        title: item.title,
        caption: item.description,
        alt: item.alt,
      },
    ];
  };

  return (
    <ScrollReveal><section className="bg-[#C1BCAC] text-[#222222] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-scroll-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="label-eyebrow text-[#494331]">{eyebrow}</p>
            <h2 className="font-display text-section-title mt-3 text-[#222222] max-w-2xl">
              {heading}
            </h2>
          </div>
          <p className="text-sm text-[#494331] max-w-sm">
            Click any space category to inspect all photographs in that collection. Every
            photograph can be added or replaced from the admin panel.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {items.map((item, idx) => {
            const gallery = getItemGallery(item);
            return (
              <button
                key={item.id}
                type="button"
                data-scroll-reveal
                data-reveal-delay={idx * 0.1}
                onClick={() => setLightboxState({ images: gallery, index: 0 })}
                data-cursor="VIEW"
                className={`inspired-pop-card group text-left ${
                  idx % 2 === 1 ? 'lg:mt-10' : ''
                }`}
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#494331]/20 bg-[#494331]/10 shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <h3 className="font-display text-2xl mt-4 text-[#494331] group-hover:text-[#222222] transition">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#222222]/80 leading-relaxed">
                  {item.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <ImageLightbox
        images={lightboxState?.images || []}
        activeIndex={lightboxState ? lightboxState.index : null}
        onClose={() => setLightboxState(null)}
        onChangeIndex={(next) =>
          setLightboxState((prev) => (prev ? { ...prev, index: next } : null))
        }
      />
    </section></ScrollReveal>
  );
}
