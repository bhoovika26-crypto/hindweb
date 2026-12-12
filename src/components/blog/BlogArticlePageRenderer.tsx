import { notFound } from 'next/navigation';
import { PublicShell } from '@/components/public/PublicShell';
import { BlogArticleClient } from './BlogArticleClient';
import { getMediaById, getMediaUrl, readCmsStore } from '@/lib/cms/store';

export async function BlogArticlePageRenderer({ urlPath }: { urlPath: string }) {
  const store = await readCmsStore();
  const normalized = urlPath.replace(/\/+$/, '');
  const article = store.articles.find(
    (a) => a.urlPath.replace(/\/+$/, '') === normalized && a.status === 'published'
  );
  if (!article) notFound();

  const coverMedia = getMediaById(store, article.coverMediaId);
  const coverUrl = getMediaUrl(store, article.coverMediaId, '/media/editorial/blog-choose-timber.webp');
  const related = store.articles
    .filter((a) => a.id !== article.id && a.status === 'published')
    .slice(0, 2)
    .map((a) => ({
      ...a,
      coverUrl: getMediaUrl(store, a.coverMediaId),
    }));

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
    image: coverUrl,
    author: {
      '@type': 'Organization',
      name: store.business.companyName,
    },
    publisher: {
      '@type': 'Organization',
      name: store.business.companyName,
    },
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
  };

  return (
    <PublicShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <BlogArticleClient
        article={article}
        coverUrl={coverUrl}
        coverAlt={coverMedia?.altText || article.title}
        relatedArticles={related}
      />
    </PublicShell>
  );
}
