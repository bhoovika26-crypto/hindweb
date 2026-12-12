import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import sanitizeHtml from 'sanitize-html';
import { getAdminSession } from '@/lib/auth';
import { getMediaUsage, pushRevision, readCmsStore, writeCmsStore } from '@/lib/cms/store';
import type { BlogArticle, FaqItem, ProductItem, TestimonialItem } from '@/lib/cms/types';

function sanitizeRichText(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(['h1', 'h2', 'h3', 'img', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'hr']),
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      img: ['src', 'alt', 'title'],
      a: ['href', 'target', 'rel'],
    },
  });
}

function revalidateAllPublic() {
  revalidatePath('/', 'layout');
  revalidatePath('/timber-suppliers-mysuru/');
  revalidatePath('/about-us/');
  revalidatePath('/products/timber-plywood/');
  revalidatePath('/products/timber-round-logs/');
  revalidatePath('/products/wooden-planks-sawn-timber/');
  revalidatePath('/products/construction-materials/');
  revalidatePath('/products/shuttering-plywood/readyboards/');
  revalidatePath('/blog/');
  revalidatePath('/faqs/');
  revalidatePath('/contact-us/');
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const store = await readCmsStore();
  return NextResponse.json({
    store,
    mediaUsage: Object.fromEntries(store.media.map((m) => [m.id, getMediaUsage(store, m.id)])),
  });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { action } = body;
    const store = await readCmsStore();

    switch (action) {
      // 1. Visual Page Section Editor
      case 'save-section-draft': {
        const { sectionId, draft, isVisible, backgroundToken, displayOrder } = body;
        const idx = store.sections.findIndex((s) => s.id === sectionId);
        if (idx === -1) return NextResponse.json({ error: 'Section not found' }, { status: 404 });
        pushRevision(store, 'section', sectionId, `Section: ${store.sections[idx].label}`, store.sections[idx]);
        store.sections[idx] = {
          ...store.sections[idx],
          draft: draft ?? store.sections[idx].draft,
          isVisible: typeof isVisible === 'boolean' ? isVisible : store.sections[idx].isVisible,
          backgroundToken: backgroundToken ?? store.sections[idx].backgroundToken,
          displayOrder: typeof displayOrder === 'number' ? displayOrder : store.sections[idx].displayOrder,
          updatedAt: new Date().toISOString(),
        };
        await writeCmsStore(store);
        return NextResponse.json({ ok: true, section: store.sections[idx] });
      }

      case 'publish-section': {
        const { sectionId, draft, isVisible, backgroundToken } = body;
        const idx = store.sections.findIndex((s) => s.id === sectionId);
        if (idx === -1) return NextResponse.json({ error: 'Section not found' }, { status: 404 });
        pushRevision(store, 'section', sectionId, `Published: ${store.sections[idx].label}`, store.sections[idx]);
        const nextDraft = draft ?? store.sections[idx].draft;
        store.sections[idx] = {
          ...store.sections[idx],
          draft: nextDraft,
          published: structuredClone(nextDraft),
          isVisible: typeof isVisible === 'boolean' ? isVisible : store.sections[idx].isVisible,
          backgroundToken: backgroundToken ?? store.sections[idx].backgroundToken,
          updatedAt: new Date().toISOString(),
        };
        await writeCmsStore(store);
        revalidateAllPublic();
        return NextResponse.json({ ok: true, section: store.sections[idx] });
      }

      // 2. Media Library Metadata, Global Replace & Delete
      case 'update-media-meta': {
        const { mediaId, title, description, caption, altText, category, focalPoint } = body;
        const idx = store.media.findIndex((m) => m.id === mediaId);
        if (idx === -1) return NextResponse.json({ error: 'Media not found' }, { status: 404 });
        store.media[idx] = {
          ...store.media[idx],
          title: title ?? store.media[idx].title,
          description: description ?? store.media[idx].description,
          caption: caption ?? store.media[idx].caption,
          altText: altInputSafe(altText, store.media[idx].altText),
          category: category ?? store.media[idx].category,
          focalPoint: focalPoint ?? store.media[idx].focalPoint,
        };
        await writeCmsStore(store);
        revalidateAllPublic();
        return NextResponse.json({ ok: true, media: store.media[idx] });
      }

      case 'replace-media-everywhere': {
        const { oldMediaId, newMediaId } = body;
        if (!oldMediaId || !newMediaId || oldMediaId === newMediaId) {
          return NextResponse.json({ error: 'Select a different replacement photo' }, { status: 400 });
        }
        for (const s of store.sections) {
          if (s.draft.mediaId === oldMediaId) s.draft.mediaId = newMediaId;
          if (s.published.mediaId === oldMediaId) s.published.mediaId = newMediaId;
          for (const content of [s.draft, s.published]) {
            content.items?.forEach((i) => {
              if (i.mediaId === oldMediaId) i.mediaId = newMediaId;
              if (i.galleryMediaIds) i.galleryMediaIds = Array.from(new Set(i.galleryMediaIds.map((id) => id === oldMediaId ? newMediaId : id)));
              if (i.hiddenGalleryMediaIds) i.hiddenGalleryMediaIds = Array.from(new Set(i.hiddenGalleryMediaIds.map((id) => id === oldMediaId ? newMediaId : id)));
            });
          }
        }
        store.heroStages.forEach((st) => { if (st.mediaId === oldMediaId) st.mediaId = newMediaId; });
        store.categories.forEach((c) => { if (c.heroMediaId === oldMediaId) c.heroMediaId = newMediaId; });
        store.products.forEach((p) => {
          if (p.featuredMediaId === oldMediaId) p.featuredMediaId = newMediaId;
          p.mediaIds = p.mediaIds.map((id) => (id === oldMediaId ? newMediaId : id));
        });
        store.woodSpecies.forEach((sp) => {
          if (sp.primaryMediaId === oldMediaId) sp.primaryMediaId = newMediaId;
          if (sp.grainMediaId === oldMediaId) sp.grainMediaId = newMediaId;
        });
        store.articles.forEach((a) => { if (a.coverMediaId === oldMediaId) a.coverMediaId = newMediaId; });
        store.seo.forEach((seo) => { if (seo.ogMediaId === oldMediaId) seo.ogMediaId = newMediaId; });
        if (store.appearance.logoMediaId === oldMediaId) store.appearance.logoMediaId = newMediaId;
        if (store.appearance.heroPosterMediaId === oldMediaId) store.appearance.heroPosterMediaId = newMediaId;
        if (store.appearance.mobileHeroMediaId === oldMediaId) store.appearance.mobileHeroMediaId = newMediaId;

        await writeCmsStore(store);
        revalidateAllPublic();
        return NextResponse.json({ ok: true });
      }

      case 'restore-media-version': {
        const { mediaId, versionIndex } = body;
        const idx = store.media.findIndex((m) => m.id === mediaId);
        if (idx === -1) return NextResponse.json({ error: 'Media not found' }, { status: 404 });
        const versions = store.media[idx].versions || [];
        const target = versions[versionIndex];
        if (!target) return NextResponse.json({ error: 'Version not found' }, { status: 404 });
        const currentUrl = store.media[idx].url;
        store.media[idx].url = target.url;
        versions.unshift({ url: currentUrl, replacedAt: new Date().toISOString(), note: 'Restored previous version' });
        store.media[idx].versions = versions.slice(0, 10);
        await writeCmsStore(store);
        revalidateAllPublic();
        return NextResponse.json({ ok: true, media: store.media[idx] });
      }

      case 'delete-media': {
        const { mediaId } = body;
        const usage = getMediaUsage(store, mediaId);
        if (usage.length > 0) {
          return NextResponse.json(
            { error: `Cannot delete: this photo is currently used in ${usage.length} place(s) (${usage[0].label}). Replace it first.` },
            { status: 409 }
          );
        }
        store.media = store.media.filter((m) => m.id !== mediaId);
        await writeCmsStore(store);
        return NextResponse.json({ ok: true });
      }

      // 3. Hero Stages & Animation Speed
      case 'save-hero-stages': {
        const { stages, animationSpeed, heroPosterMediaId, mobileHeroMediaId, heroVideoUrl } = body;
        if (Array.isArray(stages)) store.heroStages = stages;
        if (animationSpeed) store.appearance.animationSpeed = animationSpeed;
        if (heroPosterMediaId !== undefined) store.appearance.heroPosterMediaId = heroPosterMediaId;
        if (mobileHeroMediaId !== undefined) store.appearance.mobileHeroMediaId = mobileHeroMediaId;
        if (heroVideoUrl !== undefined) store.appearance.heroVideoUrl = heroVideoUrl;
        await writeCmsStore(store);
        revalidateAllPublic();
        return NextResponse.json({ ok: true });
      }

      // 4. Products CRUD
      case 'save-product': {
        const product = body.product as ProductItem;
        const idx = store.products.findIndex((p) => p.id === product.id);
        if (idx !== -1) {
          pushRevision(store, 'product', product.id, `Product: ${store.products[idx].name}`, store.products[idx]);
          store.products[idx] = product;
        } else {
          store.products.push({
            ...product,
            id: product.id || `prod-${Date.now()}`,
            displayOrder: store.products.length + 1,
          });
        }
        await writeCmsStore(store);
        revalidateAllPublic();
        return NextResponse.json({ ok: true });
      }

      case 'delete-product': {
        store.products = store.products.filter((p) => p.id !== body.productId);
        await writeCmsStore(store);
        revalidateAllPublic();
        return NextResponse.json({ ok: true });
      }

      // 5. Blog Articles CRUD
      case 'save-article': {
        const incoming = body.article as BlogArticle;
        const cleanHtml = sanitizeRichText(incoming.contentHtml || '');
        const words = cleanHtml.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
        const readingMinutes = Math.max(1, Math.round(words / 180));
        const article: BlogArticle = {
          ...incoming,
          contentHtml: cleanHtml,
          readingMinutes,
          updatedAt: new Date().toISOString(),
        };
        const idx = store.articles.findIndex((a) => a.id === article.id);
        if (idx !== -1) {
          pushRevision(store, 'article', article.id, `Article: ${store.articles[idx].title}`, store.articles[idx]);
          store.articles[idx] = article;
        } else {
          store.articles.unshift({
            ...article,
            id: article.id || `blog-${Date.now()}`,
            publishedAt: new Date().toISOString(),
          });
        }
        await writeCmsStore(store);
        revalidateAllPublic();
        revalidatePath(article.urlPath);
        return NextResponse.json({ ok: true, article });
      }

      // 6. FAQs CRUD
      case 'save-faqs': {
        store.faqs = body.faqs as FaqItem[];
        await writeCmsStore(store);
        revalidateAllPublic();
        return NextResponse.json({ ok: true });
      }

      // 7. Testimonials (Customer Reviews)
      case 'save-testimonials': {
        store.testimonials = body.testimonials as TestimonialItem[];
        await writeCmsStore(store);
        revalidateAllPublic();
        return NextResponse.json({ ok: true });
      }

      // 8. SEO Metadata
      case 'save-seo': {
        const { seo, redirects } = body;
        if (Array.isArray(seo)) store.seo = seo;
        if (Array.isArray(redirects)) store.redirects = redirects;
        await writeCmsStore(store);
        revalidateAllPublic();
        return NextResponse.json({ ok: true });
      }

      // 9. Business & Appearance Settings
      case 'save-business': {
        pushRevision(store, 'settings', 'business', 'Business Settings', store.business);
        store.business = body.business;
        await writeCmsStore(store);
        revalidateAllPublic();
        return NextResponse.json({ ok: true });
      }

      case 'save-appearance': {
        pushRevision(store, 'settings', 'appearance', 'Appearance Settings', store.appearance);
        store.appearance = body.appearance;
        await writeCmsStore(store);
        revalidateAllPublic();
        return NextResponse.json({ ok: true });
      }

      // 10. Restore Revision
      case 'restore-revision': {
        const rev = store.revisions.find((r) => r.id === body.revisionId);
        if (!rev) return NextResponse.json({ error: 'Revision not found' }, { status: 404 });
        if (rev.entityType === 'section') {
          const idx = store.sections.findIndex((s) => s.id === rev.entityId);
          if (idx !== -1) store.sections[idx] = rev.snapshot as typeof store.sections[number];
        } else if (rev.entityType === 'product') {
          const idx = store.products.findIndex((p) => p.id === rev.entityId);
          if (idx !== -1) store.products[idx] = rev.snapshot as typeof store.products[number];
        } else if (rev.entityType === 'article') {
          const idx = store.articles.findIndex((a) => a.id === rev.entityId);
          if (idx !== -1) store.articles[idx] = rev.snapshot as typeof store.articles[number];
        }
        await writeCmsStore(store);
        revalidateAllPublic();
        return NextResponse.json({ ok: true });
      }

      default:
        return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
    }
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : 'CMS update failed' }, { status: 500 });
  }
}

function altInputSafe(val: unknown, fallback: string): string {
  return typeof val === 'string' && val.trim() ? val.trim() : fallback;
}
