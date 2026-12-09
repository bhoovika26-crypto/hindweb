import type { Metadata } from 'next';
import { BlogArticlePageRenderer } from '@/components/blog/BlogArticlePageRenderer';
import { getMediaUrl, getSeoForPath, readCmsStore } from '@/lib/cms/store';

export const dynamic = 'force-dynamic';

const PATH = '/teak-vs-other-woods-best-wood-for-furniture/';

export async function generateMetadata(): Promise<Metadata> {
  const store = await readCmsStore();
  const seo = getSeoForPath(store, PATH);
  const art = store.articles.find((a) => a.urlPath === PATH);
  return {
    title: seo?.seoTitle || art?.seoTitle || 'Teak vs Other Woods: Best Wood for Furniture',
    description: seo?.metaDescription || art?.metaDescription,
    alternates: { canonical: PATH },
    openGraph: {
      title: seo?.seoTitle || art?.seoTitle,
      description: seo?.metaDescription || art?.metaDescription,
      images: [{ url: getMediaUrl(store, art?.coverMediaId) }],
    },
  };
}

export default async function BlogArticle2Page() {
  return <BlogArticlePageRenderer urlPath={PATH} />;
}
