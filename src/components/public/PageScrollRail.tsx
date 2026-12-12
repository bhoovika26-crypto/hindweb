'use client';

import { useEffect, useRef, useState } from 'react';

export function PageScrollRail() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add('has-page-scroll-rail');
    const update = () => {
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      setScrollable(max > 20);
      setProgress(max ? Math.max(0, Math.min(1, window.scrollY / max)) : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    return () => {
      document.documentElement.classList.remove('has-page-scroll-rail');
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      observer.disconnect();
    };
  }, []);

  const moveTo = (clientY: number) => {
    const track = trackRef.current;
    if (!track) return;
    const bounds = track.getBoundingClientRect();
    const position = Math.max(0, Math.min(1, (clientY - bounds.top) / bounds.height));
    window.scrollTo({ top: position * Math.max(0, document.documentElement.scrollHeight - window.innerHeight), behavior: 'instant' });
  };

  if (!scrollable) return null;

  return (
    <div
      ref={trackRef}
      role="scrollbar"
      aria-label="Page scroll"
      aria-controls="public-page-content"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      tabIndex={0}
      onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); moveTo(event.clientY); }}
      onPointerMove={(event) => { if (event.currentTarget.hasPointerCapture(event.pointerId)) moveTo(event.clientY); }}
      onKeyDown={(event) => {
        const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const steps: Record<string, number> = { ArrowDown: 80, ArrowUp: -80, PageDown: window.innerHeight * 0.85, PageUp: -window.innerHeight * 0.85 };
        if (event.key === 'Home' || event.key === 'End' || event.key in steps) {
          event.preventDefault();
          window.scrollTo({ top: event.key === 'Home' ? 0 : event.key === 'End' ? max : window.scrollY + steps[event.key], behavior: 'instant' });
        }
      }}
      className="group fixed right-1 top-24 bottom-8 z-40 hidden w-6 cursor-pointer touch-none select-none items-stretch justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#B87333] md:flex"
    >
      <span className="pointer-events-none relative h-full w-px rounded-full bg-[#878472]/40">
        <span className="absolute inset-x-0 top-0 origin-top bg-[#B87333]" style={{ height: `${progress * 100}%` }} />
        <span className="absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#EAECE7] bg-[#B87333] shadow-[0_0_12px_rgba(184,115,51,0.45)] transition-[box-shadow,transform] duration-300 group-hover:scale-125" style={{ top: `${progress * 100}%` }} />
      </span>
    </div>
  );
}
