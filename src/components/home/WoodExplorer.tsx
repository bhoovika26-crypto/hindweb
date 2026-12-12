'use client';

import { useState } from 'react';
import type { WoodSpecies } from '@/lib/cms/types';
import { TextureMagnifier } from '@/components/public/TextureMagnifier';

export interface EnrichedSpecies extends WoodSpecies {
  primaryImageUrl: string;
  grainImageUrl: string;
  grainFallbackUrl?: string;
  grainIllustrative: boolean;
}

export function WoodExplorer({ speciesList }: { speciesList: EnrichedSpecies[] }) {
  const [selectedId, setSelectedId] = useState(speciesList[0]?.id || '');
  const selected = speciesList.find((species) => species.id === selectedId) || speciesList[0];
  if (!selected) return null;

  return (
    <section className="bg-[#C1BCAC]/35 py-16 sm:py-24 border-t border-[#494331]/12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-6 flex flex-wrap gap-2.5" aria-label="Choose a wood grain">
          {speciesList.map((species) => (
            <button
              key={species.id}
              type="button"
              aria-pressed={species.id === selected.id}
              onClick={() => setSelectedId(species.id)}
              className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition ${
                species.id === selected.id
                  ? 'bg-[#494331] text-[#DCE0D9] shadow-sm'
                  : 'border border-[#494331]/25 bg-[#EAECE7] text-[#494331] hover:border-[#494331]'
              }`}
            >
              {species.name}
            </button>
          ))}
        </div>
        <TextureMagnifier
          imageUrl={selected.grainImageUrl}
          fallbackUrl={selected.grainFallbackUrl}
          alt={`${selected.grainIllustrative ? 'Illustrative ' : ''}${selected.name} grain texture`}
          title={`${selected.name} grain up close`}
          subtitle={selected.grainIllustrative ? 'Illustrative grain sample. Natural wood varies in colour and pattern.' : 'Natural wood varies in colour and pattern.'}
        />
      </div>
    </section>
  );
}
