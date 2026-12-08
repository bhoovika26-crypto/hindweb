'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { StickyFaqDeck } from '@/components/faqs/StickyFaqDeck';
import type { FaqItem } from '@/lib/cms/types';

export function HomepageFaqs({ faqs }: { faqs: FaqItem[] }) {
  return (
    <section className="bg-[#C1BCAC]/45 text-[#222222] py-20 sm:py-28 border-t border-[#494331]/12">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="label-eyebrow text-[#878472]">FAQs</p>
            <h2 className="font-display text-section-title mt-3 text-[#494331]">
              Frequently Asked Questions
            </h2>
          </div>
          <Link
            href="/faqs/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#494331] hover:underline"
          >
            Read More <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <StickyFaqDeck faqs={faqs} />
      </div>
    </section>
  );
}
