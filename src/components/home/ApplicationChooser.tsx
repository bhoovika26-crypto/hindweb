'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { APPLICATION_RECOMMENDATIONS, type ApplicationKey } from '@/lib/application-recommendations';

export function ApplicationChooser() {
  const [selected, setSelected] = useState<ApplicationKey>('doors');
  const recommendation = APPLICATION_RECOMMENDATIONS[selected];

  return (
    <section className="bg-[#DCE0D9] px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl rounded-sm border border-[#494331]/15 bg-[#C1BCAC]/35 p-6 sm:p-10 lg:p-12">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-12 mb-8">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-2 h-4 w-4 shrink-0 text-[#494331]" />
            <h2 className="max-w-xl font-display text-2xl leading-tight sm:text-3xl text-[#494331]">Not sure which wood fits your project? Choose by application</h2>
          </div>
          <div className="flex flex-wrap gap-2 lg:justify-end" aria-label="Choose an application">
            {(Object.keys(APPLICATION_RECOMMENDATIONS) as ApplicationKey[]).map((key) => (
              <button key={key} type="button" aria-pressed={selected === key} onClick={() => setSelected(key)} className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${selected === key ? 'bg-[#222222] text-[#DCE0D9]' : 'bg-[#DCE0D9] text-[#494331] hover:bg-[#C1BCAC]'}`}>
                {APPLICATION_RECOMMENDATIONS[key].label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 lg:gap-12 border-t border-[#494331]/15 pt-7">
          <div className="min-w-0 max-w-3xl">
            <p className="text-sm text-[#222222]/85">{recommendation.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {recommendation.species.map((name) => <span key={name} className="rounded-sm border border-[#494331]/25 bg-[#DCE0D9] px-3 py-1 text-xs font-medium text-[#494331]">{name}</span>)}
            </div>
          </div>
          <Link href={`/products/timber-plywood?application=${selected}#material-directory`} className="self-start md:self-end shrink-0 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#494331] hover:underline">
            Explore {recommendation.label} Range <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
