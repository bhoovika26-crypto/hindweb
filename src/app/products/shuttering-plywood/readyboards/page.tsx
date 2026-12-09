import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
import { PublicShell } from '@/components/public/PublicShell';
import { ReadyboardsSelector } from '@/components/products/ReadyboardsSelector';
import { BrandCardsGrid, BrandInfoText } from '@/components/products/BrandInfoText';
import { getMediaUrl, getSeoForPath, readCmsStore } from '@/lib/cms/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const store = await readCmsStore();
  const seo = getSeoForPath(store, '/products/shuttering-plywood/readyboards/');
  return {
    title: seo?.seoTitle || 'Shuttering Plywood Dealers in Mysuru | 8x4 Sheets',
    description:
      seo?.metaDescription ||
      'Durable, water-resistant 8x4 shuttering plywood for columns, slabs and beams. Small and bulk orders from trusted plywood dealers in Mysuru.',
    alternates: { canonical: '/products/shuttering-plywood/readyboards/' },
  };
}

export default async function ShutteringPlywoodPage() {
  const store = await readCmsStore();
  const waClean = store.business.whatsappNumber?.replace(/\D/g, '') || '';
  const brandIds = store.appearance.brandMediaIds || {};
  const brandImageUrls: Record<string, string> = {
    'red-tag': getMediaUrl(store, brandIds['red-tag'] || 'ply-shuttering'),
    'mine-gold': getMediaUrl(store, brandIds['mine-gold'] || 'ply-shuttering'),
    magnus: getMediaUrl(store, brandIds['magnus'] || 'ply-shuttering'),
    'k-board': getMediaUrl(store, brandIds['k-board'] || 'ply-readyboards'),
  };

  return (
    <PublicShell>
      <section className="pt-32 pb-16 bg-[#222222] text-[#DCE0D9]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-[#878472] mb-6 flex flex-wrap items-center gap-2">
            <Link href="/timber-suppliers-mysuru/" className="hover:text-[#DCE0D9]">Home</Link>
            <span>/</span>
            <Link href="/products/timber-plywood/" className="hover:text-[#DCE0D9]">Products</Link>
            <span>/</span>
            <span className="text-[#C1BCAC]">Shuttering Plywood &amp; Readyboards</span>
          </nav>
          <p className="label-eyebrow text-[#878472]">Category 04 · 8x4 Sheets &amp; Readyboards</p>
          <h1 className="font-display text-hero mt-3 text-[#DCE0D9]">
            Shuttering Plywood &amp; Readyboards
          </h1>
          <p className="mt-5 text-base sm:text-xl text-[#C1BCAC] max-w-3xl font-light leading-relaxed">
            Durable, water-resistant 8x4 standard shuttering plywood for concrete formwork, columns,
            slabs and beams. Available for small and bulk orders from trusted shuttering plywood
            dealers in Mysuru.
          </p>
        </div>
      </section>

      <section className="bg-[#DCE0D9] text-[#222222] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-16">
          {/* Shuttering Plywood */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 aspect-[16/10] overflow-hidden rounded-sm border border-[#494331]/20 bg-[#222222]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getMediaUrl(store, 'ply-shuttering')}
                alt="8x4 standard shuttering plywood sheets"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="lg:col-span-6">
              <p className="label-eyebrow text-[#878472]">8x4 Concrete Formwork</p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#494331] mt-2">
                Shuttering Plywood
              </h2>
              <p className="mt-4 text-base text-[#222222]/85 leading-relaxed">
                Durable, water-resistant 8x4 standard shuttering plywood for concrete formwork,
                columns, slabs and beams. Available for small and bulk orders from trusted
                shuttering plywood dealers in Mysuru.
              </p>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#878472] mb-3">
                  Brands Available (Click any brand for details)
                </p>
                <BrandCardsGrid brandImageUrls={brandImageUrls} />
              </div>
            </div>
          </div>

          {/* Readyboards */}
          <div className="border-t border-[#494331]/15 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 lg:order-2 aspect-[16/10] overflow-hidden rounded-sm border border-[#494331]/20 bg-[#222222]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getMediaUrl(store, 'ply-readyboards')}
                alt="Pre-finished Readyboards 30 kg and 34 kg"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 lg:order-1">
              <p className="label-eyebrow text-[#878472]">Pre-Finished Boards</p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#494331] mt-2">
                Readyboards
              </h2>
              <p className="mt-4 text-base text-[#222222]/85 leading-relaxed">
                <BrandInfoText
                  text="Pre-finished boards from Red Tag, Mine Gold, Magnus and K Board - Glowz that save time and effort. Available in 30 kg and 34 kg readyboards."
                  brandImageUrls={brandImageUrls}
                />
              </p>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-sm border border-[#494331]/20">
                  <thead className="bg-[#494331] text-[#DCE0D9]">
                    <tr>
                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider">Weight</th>
                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider">Sizes Available</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#494331]/15 bg-[#EAECE7]">
                    <tr>
                      <td className="px-4 py-3 font-semibold text-[#494331]">Readyboards 30 kg</td>
                      <td className="px-4 py-3">8x9, 8x12, 8x18, 8x24, 8x48</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-[#494331]">Readyboards 34 kg</td>
                      <td className="px-4 py-3">8x9, 8x12, 8x18, 8x24, 8x48</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs italic text-[#494331]">
                Contact us for current availability and bulk pricing.
              </p>
            </div>
          </div>

          <ReadyboardsSelector />

          {/* Bulk Enquiry Banner */}
          <div className="rounded-sm bg-[#494331] text-[#DCE0D9] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-3xl sm:text-4xl">
                Need timber, plywood or construction materials in bulk?
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact-us/#enquiry-form"
                className="inline-flex items-center gap-2 rounded-full bg-[#DCE0D9] text-[#222222] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
              >
                Get a Quote <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={`tel:${store.business.phonePrimary.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#DCE0D9]/35 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
              >
                <Phone className="h-3.5 w-3.5" /> Call Now
              </a>
              {waClean.length >= 10 && (
                <a
                  href={`https://wa.me/${waClean}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DCE0D9]/35 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> WhatsApp Us
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
