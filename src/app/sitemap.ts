import type { MetadataRoute } from 'next';
import { readCmsStore } from '@/lib/cms/store';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://hindustansawmill.in').replace(/\/+$/, '');
  const store = await readCmsStore();

  const staticRoutes = [
    '/timber-suppliers-mysuru/',
    '/about-us/',
    '/products/timber-plywood/',
    '/products/timber-round-logs/',
    '/products/wooden-planks-sawn-timber/',
    '/products/construction-materials/',
    '/products/shuttering-plywood/readyboards/',
    '/blog/',
    '/faqs/',
    '/contact-us/',
    '/privacy-policy/',
  ];

  const articleRoutes = store.articles
    .filter((a) => a.status === 'published')
    .map((a) => a.urlPath);

  const all = Array.from(new Set([...staticRoutes, ...articleRoutes]));

  return all.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '/timber-suppliers-mysuru/' ? 1.0 : 0.8,
  }));
}
