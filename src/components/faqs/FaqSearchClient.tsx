'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { StickyFaqDeck } from '@/components/faqs/StickyFaqDeck';
import type { FaqItem } from '@/lib/cms/types';

export function FaqSearchClient({ faqs }: { faqs: FaqItem[] }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return faqs;
    return faqs.filter(
      (f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
    );
  }, [faqs, query]);

  return (
    <div>
      <div className="relative mb-10 max-w-xl">
        <Search className="h-4 w-4 text-[#878472] absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions (e.g., teakwood, bulk, delivery, shuttering)..."
          className="w-full rounded-full border border-[#494331]/25 bg-[#EAECE7] pl-11 pr-5 py-3.5 text-sm text-[#222222] focus:outline-none focus:border-[#494331]"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-[#878472] py-8">
          No matching questions found. Try a different keyword or contact our Mysuru team directly.
        </p>
      ) : (
        <StickyFaqDeck faqs={filtered} />
      )}
    </div>
  );
}
