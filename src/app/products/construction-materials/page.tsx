import type { Metadata } from 'next';
import Link from 'next/link';
import { PublicShell } from '@/components/public/PublicShell';
import { ProductCategoryView } from '@/components/products/ProductCategoryView';
import { getMediaById, getMediaUrl, getSeoForPath, readCmsStore } from '@/lib/cms/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const store = await readCmsStore();
  const seo = getSeoForPath(store, '/products/construction-materials/');
  return {
    title: seo?.seoTitle || 'Shuttering sheets & Construction Materials Dealers Mysuru',
    description:
      seo?.metaDescription ||
      'Construction timber suppliers and dealers in Mysuru for shuttering sheets, jacks, aero span, H frame scaffolding and C clamps (shikanja). Call for bulk rates.',
    alternates: { canonical: '/products/construction-materials/' },
  };
}

export default async function ConstructionMaterialsPage() {
  const store = await readCmsStore();
  const products = store.products
    .filter((p) => p.categoryId === 'cat-construction' && p.isPublished)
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
        imageUrl: getMediaUrl(store, p.featuredMediaId, '/media/construction/h-frame-scaffolding.webp'),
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
            <span className="text-[#C1BCAC]">Construction Materials</span>
          </nav>
          <p className="label-eyebrow text-[#878472]">Category 03 · Formwork &amp; Scaffolding</p>
          <h1 className="font-display text-hero mt-3 text-[#DCE0D9]">Construction Materials</h1>
          <p className="mt-5 text-base sm:text-xl text-[#C1BCAC] max-w-3xl font-light leading-relaxed">
            Everything your site needs, from one trusted source. We are construction timber
            suppliers and dealers in formwork and scaffolding materials.
          </p>
        </div>
      </section>

      <section className="bg-[#DCE0D9] text-[#222222] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ProductCategoryView
            products={products}
            categoryName="Construction Materials"
          />
          <p className="mt-8 text-xs text-[#878472]">
            Note: Product visuals are illustrative and do not represent verified load ratings or
            safety certifications. Contact our Mysuru team for site specifications and bulk rates.
          </p>
        </div>
      </section>
    </PublicShell>
  );
}
