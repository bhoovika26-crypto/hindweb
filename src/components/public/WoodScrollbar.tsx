'use client';

import { useEffect, useRef, useState } from 'react';

const WOOD_SCROLL_URL =
  'https://manrgtqcjxjozliwfqve.supabase.co/storage/v1/object/public/media/brand/scroll-wood.png';

export function WoodScrollbar() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [scrollable, setScrollable] = useState(false);
  const draggingRef = useRef(false);

  useEffect(() => {
    document.documentElement.classList.add('has-wood-scrollbar');

    const update = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 20) {
        setScrollable(false);
        setProgress(0);
        return;
      }
      setScrollable(true);
      setProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      document.documentElement.classList.remove('has-wood-scrollbar');
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const scrollToClientY = (clientY: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: ratio * maxScroll, behavior: 'auto' });
  };

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!draggingRef.current) return;
      scrollToClientY(e.clientY);
    };
    const onUp = () => {
      draggingRef.current = false;
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  if (!scrollable) return null;

  const thumbHeight = 144;

  return (
    <div
      ref={trackRef}
      onPointerDown={(e) => {
        draggingRef.current = true;
        scrollToClientY(e.clientY);
      }}
      role="scrollbar"
      aria-label="Page scroll"
      aria-valuenow={Math.round(progress * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
      className="hidden md:flex fixed right-1.5 top-24 bottom-6 z-40 w-10 justify-center cursor-pointer select-none"
    >
      {/* Subtle vertical rail */}
      <div className="h-full w-px bg-[#494331]/20 rounded-full" />

      {/* Moving Glowing Wood Log Thumb */}
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 transition-transform duration-75"
        style={{
          top: `calc(${progress * 100}% - ${progress * thumbHeight}px)`,
          height: `${thumbHeight}px`,
        }}
      >
        <div className="absolute inset-0 rounded-full bg-[#E09F5A]/30 blur-md scale-110" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={WOOD_SCROLL_URL}
          alt=""
          draggable={false}
          className="relative h-full w-auto object-contain drop-shadow-[0_0_12px_rgba(224,159,90,0.8)] drop-shadow-[0_0_24px_rgba(217,148,85,0.45)]"
        />
      </div>
    </div>
  );
}
