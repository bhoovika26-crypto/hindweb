import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PublicShell } from '@/components/public/PublicShell';
import { FaqSearchClient } from '@/components/faqs/FaqSearchClient';
import { getSeoForPath, readCmsStore } from '@/lib/cms/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const store = await readCmsStore();
  const seo = getSeoForPath(store, '/faqs/');
  return {
    title: seo?.seoTitle || 'Frequently Asked Questions | Hindustan Saw Mill & Wood Industries',
    description:
      seo?.metaDescription ||
      'Answers to common questions about timber supply, bulk orders, teakwood, shuttering plywood and delivery across Mysuru, Karnataka and India.',
    alternates: { canonical: '/faqs/' },
  };
}

export default async function FaqsPage() {
  const store = await readCmsStore();
  const faqs = store.faqs
    .filter((f) => f.isPublished)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <PublicShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="pt-32 pb-16 bg-[#222222] text-[#DCE0D9]">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-[#878472] mb-6 flex items-center gap-2">
            <Link href="/timber-suppliers-mysuru/" className="hover:text-[#DCE0D9]">Home</Link>
            <span>/</span>
            <span className="text-[#C1BCAC]">FAQs</span>
          </nav>
          <p className="label-eyebrow text-[#878472]">Frequently Asked Questions</p>
          <h1 className="font-display text-hero mt-3 text-[#DCE0D9]">
            Questions &amp; Answers
          </h1>
          <p className="mt-5 text-base sm:text-xl text-[#C1BCAC] max-w-2xl font-light">
            Everything you need to know about ordering timber, wooden planks, shuttering plywood
            and construction materials from our Mysuru saw mill.
          </p>
        </div>
      </section>

      <section className="bg-[#DCE0D9] text-[#222222] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <FaqSearchClient faqs={faqs} />

          <div className="mt-16 rounded-sm bg-[#494331] text-[#DCE0D9] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl">Still have a specific requirement?</h2>
              <p className="mt-2 text-sm text-[#C1BCAC]">
                Call us or send an enquiry with your sizes and quantity.
              </p>
            </div>
            <Link
              href="/contact-us/#enquiry-form"
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#DCE0D9] text-[#222222] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
            >
              Get a Quote <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
