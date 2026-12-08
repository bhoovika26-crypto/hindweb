'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import type { WoodSpecies } from '@/lib/cms/types';

export interface EnrichedSpecies extends WoodSpecies {
  primaryImageUrl: string;
  grainImageUrl: string;
}

const APPLICATION_RECOMMENDATIONS: Record<string, { summary: string; species: string[]; href: string }> = {
  Doors: {
    summary: 'Main doors and frames need strength, stability and durability against sun and moisture.',
    species: ['Teakwood', 'Mahogany', 'Honne', 'Nandi', 'Mathi'],
    href: '/products/timber-round-logs/',
  },
  Windows: {
    summary: 'Windows need timber that handles sun, rain and humidity without twisting.',
    species: ['Teakwood', 'Honne', 'Nandi', 'Mathi'],
    href: '/products/wooden-planks-sawn-timber/',
  },
  Furniture: {
    summary: 'Beds, wardrobes, sofas and dining tables need attractive grain, clean finish and lasting strength.',
    species: ['Teakwood', 'Mahogany', 'Silverwood', 'Neem'],
    href: '/teak-vs-other-woods-best-wood-for-furniture/',
  },
  Construction: {
    summary: 'Beams, rafters, concrete formwork and safe site access.',
    species: ['Honne', 'Nandi', 'Mathi', 'Shuttering Plywood', 'Construction Materials'],
    href: '/products/construction-materials/',
  },
  'Interior work': {
    summary: 'Panelling, shelves, cabinets and ready boards at practical budgets.',
    species: ['Silverwood', 'Pine', 'Mahogany', 'Readyboards'],
    href: '/products/shuttering-plywood/readyboards/',
  },
};

export function WoodExplorer({
  speciesList,
  whatsappNumber,
}: {
  speciesList: EnrichedSpecies[];
  whatsappNumber?: string;
}) {
  const [selectedId, setSelectedId] = useState(speciesList[0]?.id || '');
  const [activeApp, setActiveApp] = useState<string>('Doors');

  const selected = speciesList.find((s) => s.id === selectedId) || speciesList[0];
  if (!selected) return null;

  const waClean = whatsappNumber?.replace(/\D/g, '') || '';
  const appRec = APPLICATION_RECOMMENDATIONS[activeApp];

  return (
    <section className="bg-[#DCE0D9] text-[#222222] py-20 sm:py-28 border-t border-[#494331]/12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="label-eyebrow text-[#878472]">Interactive Wood Explorer</p>
            <h2 className="font-display text-section-title mt-3 text-[#494331]">
              Explore our timber species.
            </h2>
          </div>
          <p className="text-sm text-[#222222]/75 max-w-md">
            Select a timber species to inspect its natural character, applications, and available forms.
          </p>
        </div>

        {/* Species Selector Pills */}
        <div className="flex flex-wrap gap-2.5 mb-10">
          {speciesList.map((sp) => {
            const active = sp.id === selected.id;
            return (
              <button
                key={sp.id}
                type="button"
                onClick={() => setSelectedId(sp.id)}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition ${
                  active
                    ? 'bg-[#494331] text-[#DCE0D9] shadow-sm'
                    : 'border border-[#494331]/25 bg-[#EAECE7] text-[#494331] hover:border-[#494331]'
                }`}
              >
                {sp.name}
              </button>
            );
          })}
        </div>

        {/* Explorer Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#EAECE7] border border-[#494331]/15 rounded-sm p-6 sm:p-10">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-5 gap-4">
            <div
              data-cursor="VIEW"
              className="sm:col-span-3 aspect-square overflow-hidden rounded-sm border border-[#494331]/15 bg-[#222222]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={selected.primaryImageUrl}
                src={selected.primaryImageUrl}
                alt={`${selected.name} timber sample`}
                className="h-full w-full object-cover transition-opacity duration-500"
              />
            </div>
            <div className="sm:col-span-2 aspect-square sm:aspect-auto overflow-hidden rounded-sm border border-[#494331]/15 bg-[#222222] relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selected.grainImageUrl}
                alt={`${selected.name} grain texture`}
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-[#222222]/80 px-3 py-1 text-[10px] tracking-[0.16em] uppercase text-[#DCE0D9]">
                Grain Sample
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#878472]">
              <Layers className="h-4 w-4" />
              <span>{selected.budgetTier} Tier</span>
            </div>
            <h3 className="font-display text-4xl sm:text-5xl text-[#494331] mt-2">
              {selected.name}
            </h3>
            <p className="mt-4 text-base text-[#222222]/85 leading-relaxed">
              {selected.summary}
            </p>

            <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-[#494331]/15 py-5 text-sm">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-[#878472]">
                  Strength &amp; Durability
                </dt>
                <dd className="font-medium text-[#222222] mt-1">{selected.strengthDurability}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-[#878472]">
                  Visual Look
                </dt>
                <dd className="font-medium text-[#222222] mt-1">{selected.lookDescription}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-[#878472]">
                  Suitable Applications
                </dt>
                <dd className="font-medium text-[#222222] mt-1">{selected.bestFor}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-[#878472]">
                  Available Forms
                </dt>
                <dd className="font-medium text-[#222222] mt-1">
                  {selected.availableForms.join(' · ')}
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/contact-us/?product=${encodeURIComponent(selected.name)}#enquiry-form`}
                data-magnetic
                className="inline-flex items-center gap-2 rounded-full bg-[#494331] text-[#DCE0D9] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#222222] transition"
              >
                Enquire for {selected.name} <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              {waClean.length >= 10 && (
                <a
                  href={`https://wa.me/${waClean}?text=${encodeURIComponent(
                    `Hello Hindustan Saw Mill & Wood Industries, I would like to enquire about ${selected.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#494331]/35 text-[#494331] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#494331]/10 transition"
                >
                  WhatsApp Enquiry
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Product Recommendation by Application */}
        <div className="mt-12 rounded-sm border border-[#494331]/15 bg-[#C1BCAC]/35 p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-[#494331]" />
              <h3 className="font-display text-2xl sm:text-3xl text-[#494331]">
                Not sure which wood fits your project? Choose by application
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.keys(APPLICATION_RECOMMENDATIONS).map((app) => (
                <button
                  key={app}
                  type="button"
                  onClick={() => setActiveApp(app)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    activeApp === app
                      ? 'bg-[#222222] text-[#DCE0D9]'
                      : 'bg-[#DCE0D9] text-[#494331] hover:bg-[#C1BCAC]'
                  }`}
                >
                  {app}
                </button>
              ))}
            </div>
          </div>

          {appRec && (
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-[#494331]/15 pt-5">
              <div>
                <p className="text-sm text-[#222222]/85">{appRec.summary}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {appRec.species.map((sp) => (
                    <span
                      key={sp}
                      className="rounded-sm border border-[#494331]/25 bg-[#DCE0D9] px-3 py-1 text-xs font-medium text-[#494331]"
                    >
                      {sp}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                href={appRec.href}
                className="shrink-0 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#494331] hover:underline"
              >
                Explore {activeApp} Range <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
