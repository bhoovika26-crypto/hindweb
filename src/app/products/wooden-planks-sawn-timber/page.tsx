import type { Metadata } from 'next';
import Link from 'next/link';
import { PublicShell } from '@/components/public/PublicShell';
import { ProductCategoryView } from '@/components/products/ProductCategoryView';
import { getMediaById, getMediaUrl, getSeoForPath, readCmsStore } from '@/lib/cms/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const store = await readCmsStore();
  const seo = getSeoForPath(store, '/products/wooden-planks-sawn-timber/');
  return {
    title: seo?.seoTitle || 'Wooden Planks & Sawn Timber in Mysuru | Saw Mill',
    description:
      seo?.metaDescription ||
      'Teak and hardwood planks cut at our own Mysuru saw mill. Smooth, ready-to-use sawn sizes for carpenters and builders across Karnataka and India.',
    alternates: { canonical: '/products/wooden-planks-sawn-timber/' },
  };
}

export default async function WoodenPlanksPage() {
  const store = await readCmsStore();
  const products = store.products
    .filter((p) => p.categoryId === 'cat-wooden-planks' && p.isPublished)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((p) => {
      const m = getMediaById(store, p.featuredMediaId);
      const orderedIds = Array.from(new Set([p.featuredMediaId, ...p.mediaIds])).filter(Boolean);
      const gallery = orderedIds.map((id) => {
        const gm = getMediaById(store, id);
        return {
          url: getMediaUrl(store, id),
          alt: gm?.altText || p.name,
          title: gm?.title || p.name,
        };
      });
      return {
        ...p,
        imageUrl: getMediaUrl(store, p.featuredMediaId, '/media/timber/planks-stack.webp'),
        altText: m?.altText || p.name,
        gallery,
      };
    });

  return (
    <PublicShell>
      <section className="pt-32 pb-16 bg-[#222222] text-[#DCE0D9]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-[#878472] mb-6 flex flex-wrap items-center gap-2">
            <Link href="/timber-suppliers-mysuru/" className="hover:text-[#DCE0D9]">Home</Link>
            <span>/</span>
            <Link href="/products/timber-plywood/" className="hover:text-[#DCE0D9]">Products</Link>
            <span>/</span>
            <span className="text-[#C1BCAC]">Wooden Planks (Sawn Sizes)</span>
          </nav>
          <p className="label-eyebrow text-[#878472]">Category 02 · Standard &amp; Custom Cuts</p>
          <h1 className="font-display text-hero mt-3 text-[#DCE0D9]">Wooden Planks (Sawn Sizes)</h1>
          <p className="mt-5 text-base sm:text-xl text-[#C1BCAC] max-w-3xl font-light leading-relaxed">
            Cut at our own saw mill in Mysuru, our wooden planks come in standard and custom sawn
            sizes, smooth, even and ready to use. Trusted by wholesale timber suppliers, customers
            and carpenters alike.
          </p>
        </div>
      </section>

      <section className="bg-[#DCE0D9] text-[#222222] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ProductCategoryView
            products={products}
            categoryName="Wooden Planks (Sawn Sizes)"
            grainUrl={getMediaUrl(store, 'timber-planks-stack')}
          />
        </div>
      </section>
    </PublicShell>
  );
}
