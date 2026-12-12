'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ScrollReveal({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const elements = container.current?.querySelectorAll<HTMLElement>('[data-scroll-reveal]');
      elements?.forEach((element) => {
        const delay = Number(element.dataset.revealDelay || 0);
        gsap.fromTo(element, { opacity: 0, y: 40 }, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', end: 'bottom 8%', toggleActions: 'play reverse play reverse' },
        });
      });
    });
    return () => motion.revert();
  }, []);

  return <div ref={container}>{children}</div>;
}
