import type { Metadata } from 'next';
import { BlogArticlePageRenderer } from '@/components/blog/BlogArticlePageRenderer';
import { getMediaUrl, getSeoForPath, readCmsStore } from '@/lib/cms/store';

export const dynamic = 'force-dynamic';

const PATH = '/how-to-care-for-wooden-furniture/';

export async function generateMetadata(): Promise<Metadata> {
  const store = await readCmsStore();
  const seo = getSeoForPath(store, PATH);
  const art = store.articles.find((a) => a.urlPath === PATH);
  return {
    title: seo?.seoTitle || art?.seoTitle || 'How to Care for Wooden Furniture: 9 Simple Tips',
    description: seo?.metaDescription || art?.metaDescription,
    alternates: { canonical: PATH },
    openGraph: {
      title: seo?.seoTitle || art?.seoTitle,
      description: seo?.metaDescription || art?.metaDescription,
      images: [{ url: getMediaUrl(store, art?.coverMediaId) }],
    },
  };
}

export default async function BlogArticle3Page() {
  return <BlogArticlePageRenderer urlPath={PATH} />;
}
