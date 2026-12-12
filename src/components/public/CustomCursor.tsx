'use client';

import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [active, setActive] = useState(false);

  useEffect(() => {
    const isFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return;

    setActive(true);
    document.body.classList.add('custom-cursor-active');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isInput = target.closest('dialog, input, textarea, select, [contenteditable="true"]');
      if (isInput) {
        setLabel('');
        if (ringRef.current) ringRef.current.style.opacity = '0';
        if (dotRef.current) dotRef.current.style.opacity = '0';
        return;
      }

      if (ringRef.current) ringRef.current.style.opacity = '1';
      if (dotRef.current) dotRef.current.style.opacity = '1';

      const cursorEl = target.closest('[data-cursor]') as HTMLElement | null;
      setLabel(cursorEl?.dataset.cursor || '');

      // Magnetic attraction on [data-magnetic]
      const magEl = target.closest('[data-magnetic]') as HTMLElement | null;
      if (magEl) {
        const rect = magEl.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
        magEl.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      }
    };

    const onOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const magEl = target?.closest('[data-magnetic]') as HTMLElement | null;
      if (magEl) {
        magEl.style.transform = 'translate3d(0, 0, 0)';
      }
    };

    const loop = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseout', onOut, { passive: true });
    rafId = requestAnimationFrame(loop);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseout', onOut);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!active) return null;

  const hasLabel = Boolean(label);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200"
        style={{ willChange: 'transform' }}
      >
        <div
          className={`rounded-full bg-[#494331] transition-all duration-200 ${
            hasLabel ? 'h-1.5 w-1.5 opacity-0' : 'h-2 w-2 opacity-100'
          }`}
        />
      </div>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9998] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200"
        style={{ willChange: 'transform' }}
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-all duration-300 ease-out ${
            hasLabel
              ? 'h-20 w-20 border-[#494331] bg-[#494331]/90 text-[#DCE0D9] shadow-lg'
              : 'h-9 w-9 border-[#494331]/55 bg-transparent'
          }`}
        >
          {hasLabel && (
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase">
              {label}
            </span>
          )}
        </div>
      </div>
    </>
  );
}
