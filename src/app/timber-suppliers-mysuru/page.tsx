import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Phone, MessageCircle, MapPin } from 'lucide-react';
import { PublicShell } from '@/components/public/PublicShell';
import { HeroAndJourney } from '@/components/home/HeroAndJourney';
import { GetInspiredGallery } from '@/components/home/GetInspiredGallery';
import { ScrollReveal } from '@/components/home/ScrollReveal';
import { WoodExplorer } from '@/components/home/WoodExplorer';
import { BestProducts } from '@/components/home/BestProducts';
import { ApplicationChooser } from '@/components/home/ApplicationChooser';
import { HomepageFaqs } from '@/components/home/HomepageFaqs';
import { getMediaById, getMediaUrl, getSeoForPath, readCmsStore } from '@/lib/cms/store';
import { getVisibleSectionPhotoIds } from '@/lib/cms/section-photos';
import { getPublicMediaUrl } from '@/lib/supabase/public-media';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const store = await readCmsStore();
  const seo = getSeoForPath(store, '/timber-suppliers-mysuru/');
  const ogUrl = getMediaUrl(store, seo?.ogMediaId || store.appearance.defaultOgMediaId);
  return {
    title: seo?.seoTitle || 'Best Timber Suppliers in Mysuru | Saw Mill & Wood Industries, Karnataka',
    description:
      seo?.metaDescription ||
      'Trusted timber suppliers in Karnataka, since 1971. Explore quality timber, wooden planks & shuttering plywood for your project.',
    alternates: { canonical: '/timber-suppliers-mysuru/' },
    openGraph: {
      title: seo?.seoTitle,
      description: seo?.metaDescription,
      images: [{ url: ogUrl }],
    },
  };
}

export default async function HomePage() {
  const store = await readCmsStore();
  const sections = Object.fromEntries(
    store.sections
      .filter((s) => s.pageId === 'home')
      .map((s) => [s.sectionKey, s])
  );

  const heroSec = sections['hero'];
  const heritageSec = sections['heritage'];
  const inspiredSec = sections['get-inspired'];
  const productsSec = sections['our-products'];
  const whySec = sections['why-choose-us'];
  const bestProductsSec = sections['best-products'];
  const ctaSec = sections['contact-cta'];

  const heroImageUrl = getMediaUrl(
    store,
    heroSec?.published.mediaId || store.appearance.heroPosterMediaId
  );
  const mobileHeroImageUrl = getMediaUrl(
    store,
    store.appearance.mobileHeroMediaId || heroSec?.published.mediaId
  );

  const stages = store.heroStages
    .slice()
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((st) => ({
      ...st,
      imageUrl: getMediaUrl(store, st.mediaId),
    }));

  const inspiredItems = (inspiredSec?.published.items || []).filter((item) => item.isVisible !== false && getVisibleSectionPhotoIds(item).length > 0).map((item) => {
    const orderedIds = getVisibleSectionPhotoIds(item);
    const media = getMediaById(store, orderedIds[0]);
    const gallery = orderedIds.map((id) => {
      const gm = getMediaById(store, id);
      return {
        url: getMediaUrl(store, id),
        title: item.title,
        caption: gm?.caption || item.description,
        alt: gm?.altText || item.title,
      };
    });
    return {
      id: item.id,
      title: item.title,
      description: item.description,
      imageUrl: getMediaUrl(store, orderedIds[0], '/media/spaces/doors-windows.webp'),
      alt: media?.altText || item.title,
      gallery,
    };
  });

  const illustratedGrains = new Set(['sp-teakwood', 'sp-mahogany', 'sp-silverwood', 'sp-pine', 'sp-neem', 'sp-honne', 'sp-nandi', 'sp-mathi']);
  const enrichedSpecies = store.woodSpecies
    .slice()
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((sp) => {
      const grainIllustrative = !sp.grainMediaId || sp.grainMediaId === 'timber-grain-macro';
      const bundledGrain = grainIllustrative && illustratedGrains.has(sp.id)
        ? `/media/timber/grains/${sp.id.replace(/^sp-/, '')}.webp`
        : undefined;
      return {
        ...sp,
        primaryImageUrl: getMediaUrl(store, sp.primaryMediaId),
        grainImageUrl: bundledGrain ? getPublicMediaUrl(bundledGrain) : getMediaUrl(store, sp.grainMediaId, '/media/timber/teak-grain-macro.webp'),
        grainFallbackUrl: bundledGrain,
        grainIllustrative,
      };
    });

  const publishedArticles = store.articles.filter((a) => a.status === 'published').slice(0, 3);
  const publishedReviews = store.testimonials.filter((t) => t.isPublished);
  const homeFaqs = store.faqs
    .filter((f) => f.isPublished && f.showOnHomepage)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const waClean = store.business.whatsappNumber?.replace(/\D/g, '') || '';

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: store.business.companyName,
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://hindustansawmill.in'}/timber-suppliers-mysuru/`,
    telephone: [store.business.phonePrimary, store.business.phoneSecondary],
    email: store.business.email,
    foundingDate: store.business.establishedYear,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '99 C, Near Ganesh Temple, Visveshwara Nagar, Vidyaranyapura',
      addressLocality: 'Mysuru',
      addressRegion: 'Karnataka',
      postalCode: '570008',
      addressCountry: 'IN',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <PublicShell isHomeHero>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Section 1: Cinematic Hero + 8-Stage Scroll Journey */}
      {heroSec?.isVisible !== false && (
        <HeroAndJourney
          hero={heroSec?.published || {}}
          heroImageUrl={heroImageUrl}
          mobileHeroImageUrl={mobileHeroImageUrl}
          heroVideoUrl={store.appearance.heroVideoUrl}
          stages={stages}
          speedPreset={store.appearance.animationSpeed}
        />
      )}

      {/* Section 2: Company Heritage */}
      {heritageSec?.isVisible !== false && (
        <section className="bg-[#DCE0D9] text-[#222222] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="flex items-baseline gap-6 mb-6">
                  <span className="font-display text-6xl sm:text-8xl font-light text-[#494331] leading-none">
                    1971
                  </span>
                  <span className="h-px flex-1 bg-[#494331]/25" />
                  <span className="label-eyebrow text-[#878472]">50+ Years</span>
                </div>
                <p className="label-eyebrow text-[#878472]">
                  {heritageSec?.published.eyebrow || 'HERITAGE · MYSURU'}
                </p>
                <h2 className="font-display text-section-title mt-3 text-[#222222]">
                  {heritageSec?.published.heading || "Mysuru's Timber Experts Since 1971"}
                </h2>
                <p className="mt-5 text-base sm:text-lg text-[#222222]/80 leading-relaxed">
                  {heritageSec?.published.body}
                </p>
                <div className="mt-8">
                  <Link
                    href={heritageSec?.published.ctaPrimaryHref || '/about-us/'}
                    data-magnetic
                    className="inline-flex items-center gap-2 rounded-full bg-[#494331] text-[#DCE0D9] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#222222] transition"
                  >
                    {heritageSec?.published.ctaPrimaryLabel || 'About Us'} <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div
                  data-cursor="VIEW"
                  className="relative aspect-[16/11] overflow-hidden rounded-sm border border-[#494331]/20 bg-[#222222]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getMediaUrl(store, heritageSec?.published.mediaId, '/media/editorial/about-sawmill.webp')}
                    alt={getMediaById(store, heritageSec?.published.mediaId)?.altText || 'Hindustan Saw Mill & Wood Industries'}
                    loading="lazy"
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section 3: Get Inspired */}
      {inspiredSec?.isVisible !== false && (
        <GetInspiredGallery
          eyebrow={inspiredSec?.published.eyebrow || 'GET INSPIRED'}
          heading={inspiredSec?.published.heading || 'Wood for every space in your life.'}
          items={inspiredItems}
        />
      )}

      <ApplicationChooser />

      {/* Section 4: Our Products (Editorial Showcase) */}
      {productsSec?.isVisible !== false && (
        <section className="bg-[#DCE0D9] text-[#222222] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <p className="label-eyebrow text-[#878472]">
                  {productsSec?.published.eyebrow || 'OUR PRODUCTS'}
                </p>
                <h2 className="font-display text-section-title mt-3 text-[#494331] max-w-2xl">
                  {productsSec?.published.heading || 'Quality timber & construction materials under one roof.'}
                </h2>
              </div>
              <Link
                href="/products/timber-plywood/"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#494331] hover:underline"
              >
                Explore Full Catalogue <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(productsSec?.published.items || []).filter((item) => item.isVisible !== false).map((item, idx) => (
                <Link
                  key={item.id}
                  href={item.href || '/products/timber-plywood/'}
                  data-cursor="EXPLORE"
                  className="group flex flex-col justify-between border border-[#494331]/15 bg-[#EAECE7] rounded-2xl overflow-hidden hover:border-[#494331]/45 transition"
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden bg-[#222222]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getMediaUrl(store, item.mediaId)}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-5 pb-3">
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#878472]">
                        0{idx + 1}
                      </span>
                      <h3 className="font-display text-2xl text-[#494331] mt-1 group-hover:text-[#222222] transition">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#222222]/80 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-2 flex justify-end">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#494331]/25 text-[#494331] group-hover:bg-[#494331] group-hover:text-[#DCE0D9] transition">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 5: Why Choose Us */}
      {whySec?.isVisible !== false && (
        <ScrollReveal>
        <section className="bg-[#222222] text-[#DCE0D9] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div data-scroll-reveal className="max-w-2xl mb-14">
              <p className="label-eyebrow text-[#878472]">
                {whySec?.published.eyebrow || 'WHY CHOOSE US'}
              </p>
              <h2 className="font-display text-section-title mt-3 text-[#DCE0D9]">
                {whySec?.published.heading || 'Built on five decades of timber discipline.'}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(whySec?.published.items || []).filter((item) => item.isVisible !== false).map((item, idx) => (
                <div
                  key={item.id}
                  data-scroll-reveal
                  data-reveal-delay={idx * 0.1}
                  className="border-t border-[#DCE0D9]/20 pt-6"
                >
                  <span className="font-display text-3xl text-[#878472]">0{idx + 1}</span>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#DCE0D9] mt-3">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#C1BCAC] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        </ScrollReveal>
      )}

      {bestProductsSec?.isVisible !== false && bestProductsSec && (
        <BestProducts
          heading={bestProductsSec.published.heading || 'Discover our best products.'}
          subheading={bestProductsSec.published.subheading || ''}
          items={(bestProductsSec.published.items || []).filter((item) => item.isVisible !== false).map((item) => ({
            id: item.id,
            title: item.title,
            description: item.description,
            href: item.href || '/products/timber-plywood/',
            imageUrl: getMediaUrl(store, item.mediaId),
            alt: getMediaById(store, item.mediaId)?.altText || item.title,
          }))}
        />
      )}

      {/* Wood grain viewer */}
      <WoodExplorer
        speciesList={enrichedSpecies}
      />

      {/* Section 8: From Our Blog */}
      <section className="bg-[#DCE0D9] text-[#222222] py-20 sm:py-28 border-t border-[#494331]/12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="label-eyebrow text-[#878472]">From Our Blog</p>
              <h2 className="font-display text-section-title mt-3 text-[#494331]">
                Guides for choosing &amp; caring for wood.
              </h2>
            </div>
            <Link
              href="/blog/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#494331] hover:underline"
            >
              Read More Articles <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {publishedArticles.map((art) => (
              <Link
                key={art.id}
                href={art.urlPath}
                data-cursor="READ"
                className="group block border border-[#494331]/15 bg-[#EAECE7] rounded-sm overflow-hidden hover:border-[#494331]/45 transition"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#222222]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getMediaUrl(store, art.coverMediaId)}
                    alt={art.title}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#878472]">
                    {art.readingMinutes} min read
                  </p>
                  <h3 className="font-display text-2xl text-[#494331] mt-2 group-hover:text-[#222222] transition">
                    {art.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#222222]/75 line-clamp-3">
                    {art.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: Customer Reviews (Strictly hidden until genuine reviews are added by admin) */}
      {publishedReviews.length > 0 && (
        <section className="bg-[#EAECE7] text-[#222222] py-20 sm:py-24 border-t border-[#494331]/12">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="label-eyebrow text-[#878472]">What Our Customers Say</p>
            <h2 className="font-display text-section-title mt-3 text-[#494331] mb-12">
              Trusted by builders, carpenters &amp; homeowners.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {publishedReviews.map((rev) => (
                <blockquote
                  key={rev.id}
                  className="rounded-sm border border-[#494331]/15 bg-[#DCE0D9] p-7 flex flex-col justify-between"
                >
                  <p className="font-display text-2xl text-[#222222] leading-snug">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                  <footer className="mt-6 text-xs uppercase tracking-[0.18em] text-[#878472]">
                    {rev.authorName} · {rev.city}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 10: Homepage FAQs */}
      <HomepageFaqs faqs={homeFaqs} />

      {/* Section 11: Cinematic Contact CTA */}
      {ctaSec?.isVisible !== false && (
        <section className="bg-[#494331] text-[#DCE0D9] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7">
                <p className="label-eyebrow text-[#C1BCAC]">
                  {ctaSec?.published.eyebrow || 'GET IN TOUCH'}
                </p>
                <h2 className="font-display text-hero mt-3 text-[#DCE0D9]">
                  {ctaSec?.published.heading || "Let's Build Something Together"}
                </h2>
                <p className="mt-5 text-base sm:text-lg text-[#C1BCAC] max-w-xl leading-relaxed">
                  {ctaSec?.published.subheading}
                </p>
                <div className="mt-8 flex flex-wrap gap-3.5">
                  <Link
                    href="/contact-us/#enquiry-form"
                    data-magnetic
                    className="inline-flex items-center gap-2 rounded-full bg-[#DCE0D9] text-[#222222] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#C1BCAC] transition"
                  >
                    Get a Quote <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={`tel:${store.business.phonePrimary.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#DCE0D9]/35 text-[#DCE0D9] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#DCE0D9]/10 transition"
                  >
                    <Phone className="h-3.5 w-3.5" /> Call Now
                  </a>
                  {waClean.length >= 10 && (
                    <a
                      href={`https://wa.me/${waClean}?text=${encodeURIComponent('Hello Hindustan Saw Mill & Wood Industries, I would like to request a quote.')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#DCE0D9]/35 text-[#DCE0D9] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#DCE0D9]/10 transition"
                    >
                      <MessageCircle className="h-3.5 w-3.5" /> WhatsApp Us
                    </a>
                  )}
                  <a
                    href={store.business.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#DCE0D9]/35 text-[#DCE0D9] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#DCE0D9]/10 transition"
                  >
                    <MapPin className="h-3.5 w-3.5" /> Visit Our Sawmill
                  </a>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="aspect-[4/5] overflow-hidden rounded-sm border border-[#DCE0D9]/20 bg-[#222222]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getMediaUrl(store, ctaSec?.published.mediaId, '/media/editorial/contact-timber.webp')}
                    alt="Hindustan Saw Mill & Wood Industries Mysuru"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </PublicShell>
  );
}
