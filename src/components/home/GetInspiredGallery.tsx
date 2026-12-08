'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ImageLightbox, type LightboxImage } from '@/components/public/ImageLightbox';

gsap.registerPlugin(ScrollTrigger);

export interface InspiredItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  alt: string;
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
  const containerRef = useRef<HTMLDivElement>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.inspired-pop-card',
        { y: 48, opacity: 0, rotate: -1.5, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          scale: 1,
          duration: 0.9,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const lightboxImages: LightboxImage[] = items.map((i) => ({
    url: i.imageUrl,
    title: i.title,
    caption: i.description,
    alt: i.alt,
  }));

  return (
    <section ref={containerRef} className="bg-[#C1BCAC] text-[#222222] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="label-eyebrow text-[#494331]">{eyebrow}</p>
            <h2 className="font-display text-section-title mt-3 text-[#222222] max-w-2xl">
              {heading}
            </h2>
          </div>
          <p className="text-sm text-[#494331] max-w-sm">
            Click any architectural study to inspect full-screen. Every photograph can be replaced
            anytime from the admin panel.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              data-cursor="VIEW"
              className={`inspired-pop-card group text-left ${
                idx % 2 === 1 ? 'lg:mt-10' : ''
              }`}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-[#494331]/20 bg-[#494331]/10 shadow-sm">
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
          ))}
        </div>
      </div>

      <ImageLightbox
        images={lightboxImages}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(next) => setLightboxIdx(next)}
      />
    </section>
  );
}
