import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PublicShell } from '@/components/public/PublicShell';
import { getMediaUrl, getSeoForPath, readCmsStore } from '@/lib/cms/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const store = await readCmsStore();
  const seo = getSeoForPath(store, '/blog/');
  return {
    title: seo?.seoTitle || 'Timber & Wood Care Guides | Hindustan Saw Mill & Wood Industries',
    description:
      seo?.metaDescription ||
      'Practical guides on choosing timber, comparing teak vs other woods, and caring for wooden furniture.',
    alternates: { canonical: '/blog/' },
  };
}

export default async function BlogListingPage() {
  const store = await readCmsStore();
  const articles = store.articles.filter((a) => a.status === 'published');

  return (
    <PublicShell>
      <section className="pt-32 pb-16 bg-[#222222] text-[#DCE0D9]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-[#878472] mb-6 flex items-center gap-2">
            <Link href="/timber-suppliers-mysuru/" className="hover:text-[#DCE0D9]">Home</Link>
            <span>/</span>
            <span className="text-[#C1BCAC]">Blog</span>
          </nav>
          <p className="label-eyebrow text-[#878472]">Editorial Guides</p>
          <h1 className="font-display text-hero mt-3 text-[#DCE0D9]">From Our Blog</h1>
          <p className="mt-5 text-base sm:text-xl text-[#C1BCAC] max-w-2xl font-light">
            Practical timber guides from Mysuru&apos;s timber experts since 1971.
          </p>
        </div>
      </section>

      <section className="bg-[#DCE0D9] text-[#222222] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((art) => (
            <Link
              key={art.id}
              href={art.urlPath}
              data-cursor="READ"
              className="group rounded-sm border border-[#494331]/15 bg-[#EAECE7] overflow-hidden flex flex-col justify-between hover:border-[#494331]/45 transition"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-[#222222]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getMediaUrl(store, art.coverMediaId)}
                    alt={art.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#878472]">
                    {art.readingMinutes} min read
                  </p>
                  <h2 className="font-display text-3xl text-[#494331] mt-2 group-hover:text-[#222222]">
                    {art.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#222222]/80 leading-relaxed">{art.excerpt}</p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#494331]">
                Read Article <ArrowUpRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
