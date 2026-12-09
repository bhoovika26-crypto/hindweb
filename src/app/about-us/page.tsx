import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PublicShell } from '@/components/public/PublicShell';
import { getMediaById, getMediaUrl, getSeoForPath, readCmsStore } from '@/lib/cms/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const store = await readCmsStore();
  const seo = getSeoForPath(store, '/about-us/');
  return {
    title: seo?.seoTitle || 'About Us | Hindustan Saw Mill & Wood Industries, Mysuru',
    description:
      seo?.metaDescription ||
      'Trusted timber suppliers in Mysuru since 1971. Teakwood, plywood, mahogany and sawmill services for builders, carpenters and homeowners.',
    alternates: { canonical: '/about-us/' },
  };
}

const CORE_VALUES = [
  { name: 'Honesty', desc: 'Fair prices, true quality and clear dealings, every time.' },
  { name: 'Quality', desc: 'Carefully selected wood, cut and finished properly.' },
  { name: 'Trust', desc: 'Relationships built over generations, since 1971.' },
  { name: 'Service', desc: 'Practical help in choosing the right wood for your project.' },
  { name: 'Reliability', desc: 'Stock and delivery you can count on, big or small orders.' },
];

export default async function AboutUsPage() {
  const store = await readCmsStore();
  const aboutHero = store.sections.find((s) => s.id === 'about-hero')?.published;
  const heroMedia = getMediaById(store, aboutHero?.mediaId || 'ed-about-sawmill');

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: '/timber-suppliers-mysuru/' },
      { '@type': 'ListItem', position: 2, name: 'About Us', item: '/about-us/' },
    ],
  };

  return (
    <PublicShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Editorial Hero */}
      <section className="pt-32 pb-16 sm:pb-24 bg-[#222222] text-[#DCE0D9]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-[#878472] mb-6 flex items-center gap-2">
            <Link href="/timber-suppliers-mysuru/" className="hover:text-[#DCE0D9]">Home</Link>
            <span>/</span>
            <span className="text-[#C1BCAC]">About Us</span>
          </nav>

          <p className="label-eyebrow text-[#878472]">
            {aboutHero?.eyebrow || 'ABOUT US · EST. 1971'}
          </p>
          <h1 className="font-display text-hero mt-4 text-[#DCE0D9] max-w-4xl">
            {aboutHero?.heading || "Mysuru's Timber Experts Since 1971"}
          </h1>

          <div className="mt-10 aspect-[16/8] overflow-hidden rounded-sm border border-[#DCE0D9]/15 bg-[#1a1a1a]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroMedia?.url || getMediaUrl(store, 'ed-about-sawmill')}
              alt={heroMedia?.altText || 'Hindustan Saw Mill & Wood Industries'}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Heritage Narrative */}
      <section className="bg-[#DCE0D9] text-[#222222] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="font-display text-7xl sm:text-8xl text-[#494331] leading-none">50+</p>
            <p className="label-eyebrow text-[#878472] mt-3">Years of Experience · Since 1971</p>
          </div>
          <div className="lg:col-span-8 space-y-6 text-base sm:text-lg text-[#222222]/85 leading-relaxed">
            <p>
              {aboutHero?.body ||
                'For over 50 years, Hindustan Saw Mill & Wood Industries has been one of the most trusted names among timber suppliers in Mysuru. Our saw mill in Mysuru supplies carefully selected timber to builders, carpenters, furniture makers and homeowners.'}
            </p>
            <p>
              We offer a complete range of wood products: timber, silverwood, teakwood, mahogany,
              plywood, shuttering plywood, readyboards, and wooden planks and boards. Whether you
              need strong wood for construction or fine wood for furniture, you will find the right
              material under one roof.
            </p>
            <p>
              We serve customers across Karnataka and have grown into dependable timber suppliers in
              India. As experienced timber suppliers and wood suppliers in Mysuru, we combine
              traditional craftsmanship with modern sawmill services and wood processing services,
              including cutting, planing and finishing, so you get the right size, the right finish
              and the right price.
            </p>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Purpose */}
      <section className="bg-[#C1BCAC]/50 text-[#222222] py-20 sm:py-24 border-y border-[#494331]/15">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border-t-2 border-[#494331] pt-6">
            <p className="label-eyebrow text-[#494331]">Our Vision</p>
            <p className="font-display text-2xl sm:text-3xl text-[#222222] mt-4 leading-snug">
              To be India&apos;s most trusted name in timber and wood, built on quality, trust and
              responsible sourcing.
            </p>
          </div>
          <div className="border-t-2 border-[#494331] pt-6">
            <p className="label-eyebrow text-[#494331]">Our Mission</p>
            <p className="font-display text-2xl sm:text-3xl text-[#222222] mt-4 leading-snug">
              To provide quality wood and sawmill services that help people build, craft and create
              spaces that last.
            </p>
          </div>
          <div className="border-t-2 border-[#494331] pt-6">
            <p className="label-eyebrow text-[#494331]">Our Purpose</p>
            <p className="font-display text-2xl sm:text-3xl text-[#222222] mt-4 leading-snug">
              To supply honest, quality timber and wood that helps people build homes, create
              furniture and shape spaces that last for generations.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#DCE0D9] text-[#222222] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="label-eyebrow text-[#878472]">Core Values</p>
          <h2 className="font-display text-section-title mt-3 text-[#494331] mb-12">
            Principles that guide every cut and delivery.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {CORE_VALUES.map((val, idx) => (
              <div
                key={val.name}
                className="rounded-sm border border-[#494331]/15 bg-[#EAECE7] p-6 flex flex-col justify-between"
              >
                <span className="text-xs uppercase tracking-[0.2em] text-[#878472]">0{idx + 1}</span>
                <div className="mt-6">
                  <h3 className="font-display text-3xl text-[#494331]">{val.name}</h3>
                  <p className="mt-2.5 text-sm text-[#222222]/80 leading-relaxed">{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#494331] text-[#DCE0D9] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl">Visit our Mysuru saw mill</h2>
            <p className="mt-2 text-sm text-[#C1BCAC] max-w-xl">
              {store.business.address}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/products/timber-plywood/"
              className="inline-flex items-center gap-2 rounded-full bg-[#DCE0D9] text-[#222222] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em]"
            >
              View Products <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact-us/#enquiry-form"
              className="inline-flex items-center gap-2 rounded-full border border-[#DCE0D9]/40 text-[#DCE0D9] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em]"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
