'use client';

import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export interface LightboxImage {
  url: string;
  title: string;
  caption?: string;
  alt?: string;
}

export function ImageLightbox({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}: {
  images: LightboxImage[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
}) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % images.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, images.length, onClose, onChangeIndex]);

  if (activeIndex === null || !images[activeIndex]) return null;
  const current = images[activeIndex];

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#222222]/95 p-4 md:p-10 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close lightbox"
        className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE0D9]/25 text-[#DCE0D9] hover:bg-[#DCE0D9]/10 transition"
      >
        <X className="h-5 w-5" />
      </button>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex - 1 + images.length) % images.length);
            }}
            aria-label="Previous image"
            className="absolute left-4 md:left-8 flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE0D9]/25 text-[#DCE0D9] hover:bg-[#DCE0D9]/10 transition"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex + 1) % images.length);
            }}
            aria-label="Next image"
            className="absolute right-4 md:right-8 flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE0D9]/25 text-[#DCE0D9] hover:bg-[#DCE0D9]/10 transition"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      <div
        className="relative max-w-5xl w-full flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full max-h-[76vh] overflow-hidden rounded-sm border border-[#DCE0D9]/15 bg-[#1a1a1a]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.url}
            alt={current.alt || current.title}
            className="mx-auto max-h-[76vh] w-auto object-contain"
          />
        </div>
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between w-full gap-2 text-[#DCE0D9]">
          <div>
            <p className="font-display text-2xl">{current.title}</p>
            {current.caption && (
              <p className="text-sm text-[#C1BCAC] mt-0.5">{current.caption}</p>
            )}
          </div>
          <span className="text-xs tracking-[0.2em] uppercase text-[#878472]">
            {activeIndex + 1} / {images.length}
          </span>
        </div>
      </div>
    </div>
  );
}
