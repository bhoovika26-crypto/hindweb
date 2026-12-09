'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PLYWOOD_BRANDS } from '@/components/products/BrandInfoText';

const BRANDS = ['Red Tag', 'Mine Gold', 'Magnus', 'K Board - Glowz'];
const SIZES = ['8x9', '8x12', '8x18', '8x24', '8x48'];
const WEIGHTS = ['30 kg', '34 kg'];

export function ReadyboardsSelector() {
  const [weight, setWeight] = useState('30 kg');
  const [size, setSize] = useState('8x9');
  const [brand, setBrand] = useState('Red Tag');

  const enquiryLabel = `Readyboards ${weight} (${size}) - ${brand}`;
  const selectedBrandInfo = PLYWOOD_BRANDS.find((b) => b.name === brand);

  return (
    <div className="rounded-sm border border-[#494331]/20 bg-[#EAECE7] p-6 sm:p-8">
      <p className="label-eyebrow text-[#878472]">Interactive Product Selector</p>
      <h3 className="font-display text-3xl text-[#494331] mt-2">
        Configure Readyboard Requirement
      </h3>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#494331] mb-2.5">
            1. Select Weight
          </p>
          <div className="flex flex-wrap gap-2">
            {WEIGHTS.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setWeight(w)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  weight === w
                    ? 'bg-[#494331] text-[#DCE0D9]'
                    : 'border border-[#494331]/25 bg-[#DCE0D9] text-[#494331]'
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#494331] mb-2.5">
            2. Select Size
          </p>
          <div className="flex flex-wrap gap-2">
            {SIZES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                  size === s
                    ? 'bg-[#494331] text-[#DCE0D9]'
                    : 'border border-[#494331]/25 bg-[#DCE0D9] text-[#494331]'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#494331] mb-2.5">
            3. Preferred Brand
          </p>
          <div className="flex flex-wrap gap-2">
            {BRANDS.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBrand(b)}
                className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                  brand === b
                    ? 'bg-[#222222] text-[#DCE0D9]'
                    : 'border border-[#494331]/25 bg-[#DCE0D9] text-[#494331]'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>
      </div>

      {selectedBrandInfo && (
        <div className="mt-6 rounded-sm border border-[#494331]/15 bg-[#DCE0D9]/70 p-4 text-xs sm:text-sm text-[#222222]/85 leading-relaxed">
          <strong className="text-[#494331]">{selectedBrandInfo.name}:</strong>{' '}
          {selectedBrandInfo.description}
        </div>
      )}

      <div className="mt-7 pt-6 border-t border-[#494331]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#878472]">Selected Configuration</p>
          <p className="font-display text-2xl text-[#222222] mt-0.5">{enquiryLabel}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`/contact-us/?category=Shuttering+Plywood+%26+Readyboards&product=${encodeURIComponent(enquiryLabel)}#enquiry-form`}
            className="inline-flex items-center gap-2 rounded-full bg-[#494331] text-[#DCE0D9] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#222222] transition"
          >
            Check Availability &amp; Bulk Pricing <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
