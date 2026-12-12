import type { Metadata } from 'next';
import Link from 'next/link';
import { PublicShell } from '@/components/public/PublicShell';
import { ProductCatalogueClient } from '@/components/products/ProductCatalogueClient';
import { getMediaUrl, getSeoForPath, readCmsStore } from '@/lib/cms/store';
import { isApplicationKey } from '@/lib/application-recommendations';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const store = await readCmsStore();
  const seo = getSeoForPath(store, '/products/timber-plywood/');
  return {
    title: seo?.seoTitle || 'Timber, Plywood & Construction Materials in Mysuru',
    description:
      seo?.metaDescription ||
      'Buy teak, mahogany and neem logs, sawn planks, shuttering plywood, readyboards and scaffolding from trusted timber suppliers in Mysuru, Karnataka.',
    alternates: { canonical: '/products/timber-plywood/' },
  };
}

export default async function ProductsMainPage({ searchParams }: { searchParams: Promise<{ application?: string | string[] }> }) {
  const application = (await searchParams).application;
  const initialApplication = typeof application === 'string' && isApplicationKey(application) ? application : null;
  const store = await readCmsStore();
  const categories = store.categories
    .filter((c) => c.isPublished)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((c) => ({
      ...c,
      imageUrl: getMediaUrl(store, c.heroMediaId),
    }));

  const products = store.products
    .slice()
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((p) => ({
      ...p,
      imageUrl: getMediaUrl(store, p.featuredMediaId),
    }));

  return (
    <PublicShell>
      <section className="pt-32 pb-16 bg-[#222222] text-[#DCE0D9]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-[#878472] mb-6 flex items-center gap-2">
            <Link href="/timber-suppliers-mysuru/" className="hover:text-[#DCE0D9]">Home</Link>
            <span>/</span>
            <span className="text-[#C1BCAC]">Our Products</span>
          </nav>
          <p className="label-eyebrow text-[#878472]">Material Catalogue</p>
          <h1 className="font-display text-hero mt-3 text-[#DCE0D9]">Our Products</h1>
          <p className="mt-5 text-base sm:text-xl text-[#C1BCAC] max-w-3xl font-light leading-relaxed">
            Quality timber suppliers in Mysuru, serving builders, carpenters, furniture makers and
            industries across Karnataka and India.
          </p>
        </div>
      </section>

      <section className="bg-[#DCE0D9] text-[#222222] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ProductCatalogueClient key={initialApplication || 'all'} categories={categories} products={products} initialApplication={initialApplication} />
        </div>
      </section>
    </PublicShell>
  );
}
