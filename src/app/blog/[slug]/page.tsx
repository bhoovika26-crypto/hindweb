import type { Metadata } from 'next';
import { BlogArticlePageRenderer } from '@/components/blog/BlogArticlePageRenderer';
import { readCmsStore } from '@/lib/cms/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const store = await readCmsStore();
  const art = store.articles.find(
    (a) => a.urlPath.replace(/\/+$/, '') === `/blog/${slug}`
  );
  return {
    title: art?.seoTitle || art?.title || 'Timber Guide | Hindustan Saw Mill & Wood Industries',
    description: art?.metaDescription || art?.excerpt,
  };
}

export default async function DynamicBlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <BlogArticlePageRenderer urlPath={`/blog/${slug}`} />;
}
