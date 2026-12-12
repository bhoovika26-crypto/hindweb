'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import type { HeroStage, PageSectionContent } from '@/lib/cms/types';
import { getPublicMediaUrl } from '@/lib/supabase/public-media';
import { QuotePopup } from './QuotePopup';

gsap.registerPlugin(ScrollTrigger);

const FOG_IMAGE_URL = getPublicMediaUrl('/brand/hero-fog-layer.png');

export function HeroAndJourney({
  hero,
  heroImageUrl,
  mobileHeroImageUrl,
  heroVideoUrl,
  stages,
  speedPreset,
}: {
  hero: PageSectionContent;
  heroImageUrl: string;
  mobileHeroImageUrl: string;
  heroVideoUrl?: string;
  stages: Array<HeroStage & { imageUrl: string }>;
  speedPreset: 'slow' | 'balanced' | 'fast';
}) {
  const heroRef = useRef<HTMLDivElement>(null);
  const journeyRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);
  const [failedHeroImages, setFailedHeroImages] = useState<string[]>([]);
  const mobileImageSrc = mobileHeroImageUrl !== heroImageUrl && !failedHeroImages.includes(mobileHeroImageUrl)
    ? mobileHeroImageUrl
    : '';

  useEffect(() => {
    const updateActiveStage = () => {
      const cards = Array.from(document.querySelectorAll<HTMLElement>('.journey-stage-card'));
      if (cards.length === 0) return;
      const targetY = window.innerHeight * 0.45;
      let bestIdx = 0;
      let bestDist = Infinity;
      cards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - targetY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      setActiveStage(bestIdx);
    };

    updateActiveStage();
    window.addEventListener('scroll', updateActiveStage, { passive: true });
    window.addEventListener('resize', updateActiveStage, { passive: true });

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      return () => {
        window.removeEventListener('scroll', updateActiveStage);
        window.removeEventListener('resize', updateActiveStage);
      };
    }

    const heroCtx = gsap.context(() => {
      gsap.to('.hero-bg-layer', {
        yPercent: 14,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    const journeyCtx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.journey-stage-card');
      cards.forEach((card) => {
        gsap.fromTo(
          card.querySelector('.journey-img-mask'),
          { clipPath: 'inset(8% 4% 8% 4%)', scale: 1.05 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            duration: speedPreset === 'slow' ? 1.2 : speedPreset === 'fast' ? 0.55 : 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              end: 'bottom 8%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      });
    }, journeyRef);

    return () => {
      window.removeEventListener('scroll', updateActiveStage);
      window.removeEventListener('resize', updateActiveStage);
      heroCtx.revert();
      journeyCtx.revert();
    };
  }, [speedPreset]);

  const visibleStages = stages.filter((s) => s.isVisible);

  return (
    <>
      {/* SECTION 1: Full-Screen Cinematic Hero */}
      <section
        ref={heroRef}
        data-motion-managed
        data-curtain-hero
        className="relative min-h-[100svh] flex items-end overflow-hidden bg-[#222222] text-[#DCE0D9]"
      >
        <div className="hero-bg-layer absolute inset-0 pointer-events-none">
          {heroVideoUrl ? (
            <video
              data-curtain-image
              autoPlay
              muted
              loop
              playsInline
              poster={heroImageUrl}
              className="h-full w-full object-cover opacity-75"
            >
              <source src={heroVideoUrl} />
            </video>
          ) : (
            <picture className="block h-full w-full">
              {mobileImageSrc && <source media="(width < 48rem)" srcSet={mobileImageSrc} />}
              <img
                data-curtain-image
                src={failedHeroImages.includes(heroImageUrl) ? '/media/hero/hero-main.webp' : heroImageUrl}
                alt={hero.heading || 'Timber that builds, Homes That Last'}
                className="h-full w-full object-cover opacity-80"
                fetchPriority="high"
                onError={(event) => {
                  const img = event.currentTarget;
                  const mobileFailed = mobileImageSrc && (img.currentSrc
                    ? img.currentSrc === new URL(mobileImageSrc, document.baseURI).href
                    : window.matchMedia('(width < 48rem)').matches);
                  const failedSrc = mobileFailed ? mobileImageSrc : heroImageUrl;
                  setFailedHeroImages((previous) => previous.includes(failedSrc) ? previous : [...previous, failedSrc]);
                }}
              />
            </picture>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#222222] via-[#222222]/45 to-[#222222]/55" />
        </div>

        {/* Seamless Rolling Photographic Fog Layers (when no hero video is active) */}
        {!heroVideoUrl && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-[2]">
            <div className="animate-fog-roll flex h-full w-[200%] opacity-65">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={FOG_IMAGE_URL}
                alt=""
                className="h-full w-1/2 object-cover"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={FOG_IMAGE_URL}
                alt=""
                className="h-full w-1/2 object-cover scale-x-[-1]"
              />
            </div>
            <div className="animate-fog-roll-reverse absolute inset-0 flex h-full w-[200%] opacity-40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={FOG_IMAGE_URL}
                alt=""
                className="h-full w-1/2 object-cover scale-x-[-1]"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={FOG_IMAGE_URL}
                alt=""
                className="h-full w-1/2 object-cover"
              />
            </div>
          </div>
        )}

        <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8 pt-32 pb-16 sm:pb-24">
          <div className="max-w-4xl">
            <span data-curtain-text className="inline-block text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C1BCAC] mb-5">
              {hero.eyebrow || 'EST. 1971'}
            </span>
            <h1 data-curtain-text className="font-display text-hero font-medium text-[#DCE0D9]">
              {hero.heading || 'Timber that builds, Homes That Last'}
            </h1>
            <p data-curtain-text className="mt-6 max-w-2xl text-base sm:text-xl text-[#C1BCAC] leading-relaxed font-light">
              {hero.subheading ||
                'Trusted timber suppliers in Mysuru, crafting strength into every project since 1971.'}
            </p>
            <div data-curtain-text className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href={hero.ctaPrimaryHref || '/products/timber-plywood/'}
                data-magnetic
                className="inline-flex items-center gap-2.5 rounded-full bg-[#DCE0D9] text-[#222222] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#C1BCAC] transition"
              >
                {hero.ctaPrimaryLabel || 'View Products'} <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href={hero.ctaSecondaryHref || '/contact-us/#enquiry-form'}
                data-magnetic
                className="inline-flex items-center gap-2.5 rounded-full border border-[#DCE0D9]/45 text-[#DCE0D9] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#DCE0D9]/10 transition"
              >
                {hero.ctaSecondaryLabel || 'Get a Quote'}
              </Link>
            </div>
          </div>

          <div className="mt-14 flex items-center justify-between border-t border-[#DCE0D9]/15 pt-5 text-xs text-[#C1BCAC]/80">
            <span className="tracking-[0.2em] uppercase">Scroll to explore the timber journey</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </div>
        </div>
      </section>

      <QuotePopup heroRef={heroRef} />

      {/* Scroll-Controlled 8-Stage Wood Transformation (Illustrative) */}
      {visibleStages.length > 0 && (
        <section
          ref={journeyRef}
          data-motion-managed
          className="bg-[#222222] text-[#DCE0D9] py-20 sm:py-28 border-t border-[#DCE0D9]/10"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Sticky Desktop Narrative Column */}
              <div className="lg:col-span-5 lg:sticky lg:top-28">
                <p className="label-eyebrow text-[#878472]">
                  Illustrative Timber Journey · 01 — 0{visibleStages.length}
                </p>
                <h2 className="font-display text-section-title mt-3 text-[#DCE0D9]">
                  From forest origin to spaces that last.
                </h2>
                <p className="mt-4 text-sm text-[#C1BCAC]/85 leading-relaxed max-w-md">
                  An illustrative look at how raw round timber is selected, transported, sawn,
                  seasoned, and finished into enduring architectural spaces.
                </p>

                <div className="mt-8 space-y-1.5 border-l border-[#DCE0D9]/15">
                  {visibleStages.map((st, idx) => {
                    const isActive = activeStage === idx;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => {
                          const el = document.getElementById(`journey-stage-${st.stageNumber}`);
                          el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }}
                        className={`flex items-center gap-2.5 text-left text-xs tracking-wider transition-all duration-300 py-1.5 pl-4 -ml-px border-l-2 ${
                          isActive
                            ? 'border-[#E09F5A] text-[#DCE0D9] font-semibold translate-x-1.5'
                            : 'border-transparent text-[#878472] hover:text-[#C1BCAC]'
                        }`}
                      >
                        <span className={isActive ? 'text-[#E09F5A]' : ''}>
                          0{st.stageNumber}
                        </span>
                        <span>·</span>
                        <span>{st.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Natural Scrolling Stage Cards */}
              <div className="lg:col-span-7 space-y-14 sm:space-y-20">
                {visibleStages.map((st) => (
                  <article
                    key={st.id}
                    id={`journey-stage-${st.stageNumber}`}
                    className="journey-stage-card group"
                  >
                    <div
                      data-cursor="VIEW"
                      className="journey-img-mask relative aspect-[16/10] overflow-hidden rounded-sm border border-[#DCE0D9]/15 bg-[#1a1a1a]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={st.imageUrl}
                        alt={st.title}
                        loading="lazy"
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <span className="absolute top-4 left-4 rounded-full bg-[#222222]/80 px-3 py-1 text-[10px] tracking-[0.2em] uppercase text-[#C1BCAC] border border-[#DCE0D9]/15">
                        Stage 0{st.stageNumber}
                      </span>
                    </div>
                    <div className="mt-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl sm:text-3xl text-[#DCE0D9]">
                        {st.title}
                      </h3>
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#878472]">
                        {st.subtitle}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-[#C1BCAC] leading-relaxed">
                      {st.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
