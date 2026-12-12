'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { getPublicMediaUrl } from '@/lib/supabase/public-media';
import { StorageImage } from './StorageImage';

export function CurtainReveal({ logoUrl, companyName }: { logoUrl?: string; companyName: string }) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const overlay = overlayRef.current;
    const hero = document.querySelector<HTMLElement>('[data-curtain-hero]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!overlay || !hero || reducedMotion.matches) {
      root.removeAttribute('data-curtain-pending');
      return;
    }

    root.setAttribute('data-curtain-pending', '');
    const logo = overlay.querySelector<HTMLElement>('[data-curtain-logo]');
    const left = overlay.querySelector<HTMLElement>('[data-curtain-left]');
    const right = overlay.querySelector<HTMLElement>('[data-curtain-right]');
    const images = hero.querySelectorAll<HTMLElement>('[data-curtain-image]');
    const text = hero.querySelectorAll<HTMLElement>('[data-curtain-text]');
    const nav = document.querySelector<HTMLElement>('[data-curtain-nav]');
    if (!logo || !left || !right) {
      root.removeAttribute('data-curtain-pending');
      return;
    }

    const background = [document.querySelector<HTMLElement>('main'), nav].filter((element): element is HTMLElement => element !== null);
    const previousInert = background.map((element) => element.inert);
    background.forEach((element) => { element.inert = true; });
    let released = false;
    const fallback: { timer?: ReturnType<typeof setTimeout> } = {};
    const release = () => {
      if (released) return;
      released = true;
      if (fallback.timer) clearTimeout(fallback.timer);
      root.removeAttribute('data-curtain-pending');
      background.forEach((element, index) => { element.inert = previousInert[index]; });
    };

    let context: gsap.Context;
    try {
      context = gsap.context(() => {
      gsap.set(images, { scale: 1.08, transformOrigin: 'center center' });
      gsap.set(text, { opacity: 0, y: 24 });
      if (nav) gsap.set(nav, { opacity: 0, y: -12 });

      const timeline = gsap.timeline({
        onComplete: () => {
          gsap.set([...images, ...text, ...(nav ? [nav] : [])], { clearProps: 'opacity,transform' });
        },
      });
      timeline.fromTo(logo, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'power2.out' }, 0)
        .to(logo, { opacity: 0, duration: 0.3, ease: 'power2.inOut' }, 1.2)
        .to(left, { xPercent: -100, duration: 1, ease: 'power3.inOut', force3D: true }, 1.5)
        .to(right, { xPercent: 100, duration: 1, ease: 'power3.inOut', force3D: true }, 1.5)
        .to(images, { scale: 1, duration: 1.5, ease: 'power2.out', force3D: true }, 1.5)
        .to(text, { opacity: 1, y: 0, duration: 0.65, stagger: 0.12, ease: 'power3.out' }, 2)
        .call(release, [], 2.5);
      if (nav) timeline.to(nav, { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' }, 2);

      const onMotionChange = () => {
        if (reducedMotion.matches) timeline.progress(1);
      };
      reducedMotion.addEventListener('change', onMotionChange);
      return () => reducedMotion.removeEventListener('change', onMotionChange);
      }, overlay);
    } catch {
      gsap.set([...images, ...text, ...(nav ? [nav] : [])], { clearProps: 'opacity,transform' });
      release();
      return;
    }
    fallback.timer = setTimeout(() => {
      context.revert();
      release();
    }, 7000);

    return () => {
      context.revert();
      release();
    };
  }, []);

  return (
    <div ref={overlayRef} aria-hidden="true" className="curtain-reveal fixed inset-0 z-[10000] overflow-hidden">
      <div data-curtain-left className="h-full w-1/2 bg-[#171717]" />
      <div data-curtain-right className="h-full w-1/2 bg-[#171717]" />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-8">
        <StorageImage data-curtain-logo src={logoUrl || getPublicMediaUrl('/brand/logo-light.png')} fallbackSrc="/brand/logo-light.png" alt={companyName} className="h-auto max-h-[28vh] w-auto max-w-[min(65vw,260px)] object-contain opacity-0" />
      </div>
    </div>
  );
}
