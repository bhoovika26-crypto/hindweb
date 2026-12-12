'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function PageMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const main = document.querySelector<HTMLElement>('main');
    if (!main) return;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const framedSections: HTMLElement[] = [];
      const context = gsap.context(() => {
        main.querySelectorAll<HTMLElement>('section').forEach((section) => {
          if (section.closest('[data-motion-managed]')) return;

          section.classList.add('section-scroll-frame');
          framedSections.push(section);
          gsap.fromTo(section, { '--section-frame-inset': '32px', '--section-frame-opacity': 0.65 }, {
            '--section-frame-inset': '8px',
            '--section-frame-opacity': 0.24,
            ease: 'none',
            scrollTrigger: { trigger: section, start: 'top 100%', end: 'top 35%', scrub: 0.6 },
          });

          if (section.querySelector('[data-scroll-reveal]')) return;

          const content = Array.from(section.children).find(
            (child): child is HTMLElement => child instanceof HTMLElement && child.tagName === 'DIV'
          );
          if (!content) return;

          gsap.fromTo(content, { opacity: 0, y: 56 }, {
            opacity: 1,
            y: 0,
            duration: 1.05,
            ease: 'power3.out',
            clearProps: 'opacity,transform',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              end: 'bottom 8%',
              toggleActions: 'play reverse play reverse',
            },
          });
        });
      }, main);
      return () => {
        context.revert();
        framedSections.forEach((section) => section.classList.remove('section-scroll-frame'));
      };
    });
    return () => media.revert();
  }, [pathname]);

  return null;
}
