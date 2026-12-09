import type { Metadata } from 'next';
import { BlogArticlePageRenderer } from '@/components/blog/BlogArticlePageRenderer';
import { getMediaUrl, getSeoForPath, readCmsStore } from '@/lib/cms/store';

export const dynamic = 'force-dynamic';

const PATH = '/blog/timber-suppliers-in-mysuru-how-to-choose-right-wood';

export async function generateMetadata(): Promise<Metadata> {
  const store = await readCmsStore();
  const seo = getSeoForPath(store, PATH);
  const art = store.articles.find((a) => a.urlPath.replace(/\/+$/, '') === PATH);
  return {
    title: seo?.seoTitle || art?.seoTitle || 'How to Choose the Right Timber for Your Home A Guide',
    description: seo?.metaDescription || art?.metaDescription,
    alternates: { canonical: PATH },
    openGraph: {
      title: seo?.seoTitle || art?.seoTitle,
      description: seo?.metaDescription || art?.metaDescription,
      images: [{ url: getMediaUrl(store, art?.coverMediaId) }],
    },
  };
}

export default async function BlogArticle1Page() {
  return <BlogArticlePageRenderer urlPath={PATH} />;
}
