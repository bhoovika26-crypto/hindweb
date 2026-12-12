import fs from 'node:fs';
import path from 'node:path';
import { INITIAL_CMS_STORE } from './seed-data';
import { ensureMediaBucket, getSupabaseAdmin } from '@/lib/supabase/server';
import { getPublicMediaUrl } from '@/lib/supabase/public-media';
import type { CmsStore, MediaAsset, PageSection, SeoRecord } from './types';

const DATA_DIR = path.join(process.cwd(), '.data');
const STORE_PATH = path.join(DATA_DIR, 'cms-store.json');
const SUPABASE_STORE_PATH = 'system/cms-store.json';

// Add new built-in sections to existing stores without overwriting edited content.
function withBestProductsSection(store: CmsStore): CmsStore {
  if (!store.sections.some((section) => section.pageId === 'home' && section.sectionKey === 'best-products')) {
    const source = INITIAL_CMS_STORE.sections.find((section) => section.id === 'home-products');
    if (source) {
      const section = structuredClone(source);
      section.id = 'home-best-products';
      section.sectionKey = 'best-products';
      section.label = 'Best Products';
      section.displayOrder = 5.5;
      section.draft.eyebrow = section.published.eyebrow = 'OUR BEST PRODUCTS';
      section.draft.heading = section.published.heading = 'Discover our best products.';
      section.draft.subheading = section.published.subheading = 'Explore our selection of timber and materials for your next project.';
      const items = [
        { id: 'best-teakwood', title: 'Teakwood', description: 'Explore teakwood for furniture, doors and other timber projects.', mediaId: 'timber-teakwood', href: '/products/timber-round-logs/' },
        { id: 'best-mahogany', title: 'Mahogany', description: 'Discover mahogany for furniture, cabinets and interiors.', mediaId: 'timber-mahogany', href: '/products/timber-round-logs/' },
        { id: 'best-readyboards', title: 'Readyboards', description: 'Explore readyboards for furniture and interior projects.', mediaId: 'ply-readyboards', href: '/products/shuttering-plywood/readyboards/' },
        { id: 'best-shuttering-plywood', title: 'Shuttering Plywood', description: 'Browse shuttering plywood for concrete formwork.', mediaId: 'ply-shuttering', href: '/products/shuttering-plywood/readyboards/' },
        { id: 'best-round-logs', title: 'Round Logs', description: 'Explore our range of timber round logs.', mediaId: 'stage-2-logs', href: '/products/timber-round-logs/' },
      ];
      section.draft.items = structuredClone(items);
      section.published.items = structuredClone(items);
      store.sections.push(section);
    }
  }
  return store;
}

export async function readCmsStore(): Promise<CmsStore> {
  const sb = getSupabaseAdmin();
  if (sb) {
    try {
      const { data, error } = await sb.storage.from('media').download(SUPABASE_STORE_PATH);
      if (!error && data) {
        const text = await data.text();
        return withBestProductsSection(JSON.parse(text) as CmsStore);
      }
    } catch {
      // Fall through to local/seed
    }
  }

  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf8');
      const parsed = withBestProductsSection(JSON.parse(raw) as CmsStore);
      if (sb) {
        await writeCmsStore(parsed);
      }
      return parsed;
    }
  } catch {
    // Ignore read-only fs errors
  }

  const seeded = withBestProductsSection(structuredClone(INITIAL_CMS_STORE));
  await writeCmsStore(seeded);
  return seeded;
}

export async function writeCmsStore(nextStore: CmsStore): Promise<void> {
  const json = JSON.stringify(nextStore, null, 2);

  const sb = getSupabaseAdmin();
  if (sb) {
    await ensureMediaBucket(sb, 'media');
    const { error } = await sb.storage
      .from('media')
      .upload(SUPABASE_STORE_PATH, Buffer.from(json, 'utf8'), {
        contentType: 'application/json',
        upsert: true,
      });
    if (error) {
      throw new Error(`Supabase CMS save failed: ${error.message}`);
    }
  }

  // Best-effort local cache write (ignored on read-only serverless filesystems like Vercel)
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(STORE_PATH, json, 'utf8');
  } catch {
    // Read-only filesystem (e.g. Vercel /var/task)
  }
}

export function getMediaById(store: CmsStore, id?: string | null): MediaAsset | undefined {
  if (!id) return undefined;
  const asset = store.media.find((m) => m.id === id);
  return asset ? { ...asset, url: getPublicMediaUrl(asset.url) } : undefined;
}

export function getMediaUrl(
  store: CmsStore,
  id?: string | null,
  fallback = '/media/hero/hero-main.webp'
): string {
  const found = getMediaById(store, id)?.url;
  return found || getPublicMediaUrl(fallback);
}

export interface MediaUsageItem {
  entityType: string;
  entityId: string;
  label: string;
}

export function getMediaUsage(store: CmsStore, mediaId: string): MediaUsageItem[] {
  const usages: MediaUsageItem[] = [];

  for (const s of store.sections) {
    if (s.published.mediaId === mediaId || s.draft.mediaId === mediaId) {
      usages.push({ entityType: 'section', entityId: s.id, label: `Page Section: ${s.label}` });
    }
    if (
      s.published.items?.some((i) => i.mediaId === mediaId || i.galleryMediaIds?.includes(mediaId)) ||
      s.draft.items?.some((i) => i.mediaId === mediaId || i.galleryMediaIds?.includes(mediaId))
    ) {
      usages.push({ entityType: 'section-item', entityId: s.id, label: `Page Section Item: ${s.label}` });
    }
  }

  for (const stage of store.heroStages) {
    if (stage.mediaId === mediaId) {
      usages.push({
        entityType: 'hero-stage',
        entityId: stage.id,
        label: `Hero Stage ${stage.stageNumber}: ${stage.title}`,
      });
    }
  }

  for (const cat of store.categories) {
    if (cat.heroMediaId === mediaId) {
      usages.push({ entityType: 'category', entityId: cat.id, label: `Category: ${cat.name}` });
    }
  }

  for (const prod of store.products) {
    if (prod.featuredMediaId === mediaId || prod.mediaIds.includes(mediaId)) {
      usages.push({ entityType: 'product', entityId: prod.id, label: `Product: ${prod.name}` });
    }
  }

  for (const sp of store.woodSpecies) {
    if (sp.primaryMediaId === mediaId || sp.grainMediaId === mediaId) {
      usages.push({ entityType: 'species', entityId: sp.id, label: `Wood Species: ${sp.name}` });
    }
  }

  for (const art of store.articles) {
    if (art.coverMediaId === mediaId) {
      usages.push({ entityType: 'article', entityId: art.id, label: `Blog Article: ${art.title}` });
    }
  }

  if (store.appearance.logoMediaId === mediaId) {
    usages.push({ entityType: 'appearance', entityId: 'logo', label: 'Site Logo' });
  }
  if (store.appearance.heroPosterMediaId === mediaId || store.appearance.mobileHeroMediaId === mediaId) {
    usages.push({ entityType: 'appearance', entityId: 'hero-poster', label: 'Hero Poster / Mobile Fallback' });
  }
  if (store.appearance.defaultOgMediaId === mediaId) {
    usages.push({ entityType: 'appearance', entityId: 'og', label: 'Default Social Share Image' });
  }

  return usages;
}

export function getPageSections(store: CmsStore, pageId: string): PageSection[] {
  return store.sections
    .filter((s) => s.pageId === pageId && s.isVisible)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getSeoForPath(store: CmsStore, pagePath: string): SeoRecord | undefined {
  return store.seo.find((s) => s.pagePath === pagePath);
}

export function pushRevision(
  store: CmsStore,
  entityType: 'section' | 'product' | 'article' | 'faq' | 'settings',
  entityId: string,
  label: string,
  snapshot: unknown
): void {
  store.revisions.unshift({
    id: `rev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    entityType,
    entityId,
    label,
    snapshot: structuredClone(snapshot),
    createdAt: new Date().toISOString(),
  });
  if (store.revisions.length > 60) {
    store.revisions = store.revisions.slice(0, 60);
  }
}
