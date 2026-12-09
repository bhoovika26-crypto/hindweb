import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, Mail, MapPin, MessageCircle, Clock, ArrowUpRight } from 'lucide-react';
import { PublicShell } from '@/components/public/PublicShell';
import { EnquiryForm } from '@/components/contact/EnquiryForm';
import { getMediaUrl, getSeoForPath, readCmsStore } from '@/lib/cms/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const store = await readCmsStore();
  const seo = getSeoForPath(store, '/contact-us/');
  return {
    title: seo?.seoTitle || 'Contact Us | Hindustan Saw Mill & Wood Industries, Mysuru',
    description:
      seo?.metaDescription ||
      'Get in touch with Hindustan Saw Mill & Wood Industries in Mysuru for timber enquiries, bulk quotations and expert wood guidance.',
    alternates: { canonical: '/contact-us/' },
  };
}

export default async function ContactUsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; product?: string }>;
}) {
  const params = await searchParams;
  const store = await readCmsStore();
  const b = store.business;
  const waClean = b.whatsappNumber?.replace(/\D/g, '') || '';

  return (
    <PublicShell>
      <section className="pt-32 pb-16 bg-[#222222] text-[#DCE0D9]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-[#878472] mb-6 flex items-center gap-2">
            <Link href="/timber-suppliers-mysuru/" className="hover:text-[#DCE0D9]">Home</Link>
            <span>/</span>
            <span className="text-[#C1BCAC]">Contact Us</span>
          </nav>
          <p className="label-eyebrow text-[#878472]">Contact Us</p>
          <h1 className="font-display text-hero mt-3 text-[#DCE0D9]">
            Let&apos;s Build Something Together
          </h1>
          <p className="mt-5 text-base sm:text-xl text-[#C1BCAC] max-w-3xl font-light leading-relaxed">
            Looking for quality timber, wooden planks or professional sawmill services? Get in touch
            with Hindustan Saw Mill &amp; Wood Industries. Our team is here to assist you with
            product enquiries, quotations and expert timber guidance.
          </p>
        </div>
      </section>

      <section className="bg-[#DCE0D9] text-[#222222] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details + Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="aspect-[16/10] overflow-hidden rounded-sm border border-[#494331]/20 bg-[#222222]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getMediaUrl(store, 'ed-contact-timber')}
                alt="Hindustan Saw Mill & Wood Industries Timber Samples"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="space-y-5 border-t border-[#494331]/15 pt-6">
              <div className="flex items-start gap-3.5">
                <Phone className="h-5 w-5 text-[#494331] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#878472]">Call Us</p>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-base font-medium text-[#222222]">
                    <a href={`tel:${b.phonePrimary.replace(/\s+/g, '')}`} className="hover:underline">
                      {b.phonePrimary}
                    </a>
                    <a href={`tel:${b.phoneSecondary.replace(/\s+/g, '')}`} className="hover:underline">
                      {b.phoneSecondary}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="h-5 w-5 text-[#494331] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#878472]">Email Us</p>
                  <a href={`mailto:${b.email}`} className="mt-1 block text-base font-medium text-[#222222] hover:underline">
                    {b.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="h-5 w-5 text-[#494331] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#878472]">Visit Us</p>
                  <p className="mt-1 text-sm text-[#222222]/85 leading-relaxed">
                    <strong>{b.companyName}</strong>
                    <br />
                    {b.address}
                  </p>
                  {b.directionsUrl && (
                    <a
                      href={b.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#494331] hover:underline"
                    >
                      Get Directions <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="h-5 w-5 text-[#494331] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#878472]">Opening Hours</p>
                  <p className="mt-1 text-sm text-[#222222]/85">{b.openingHours}</p>
                </div>
              </div>
            </div>

            {waClean.length >= 10 && (
              <a
                href={`https://wa.me/${waClean}?text=${encodeURIComponent('Hello Hindustan Saw Mill & Wood Industries, I would like to enquire about timber.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#494331] text-[#494331] py-3.5 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#494331] hover:text-[#DCE0D9] transition"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Us
              </a>
            )}

            {b.mapEmbedUrl && (
              <div className="aspect-[16/10] overflow-hidden rounded-sm border border-[#494331]/20 bg-[#C1BCAC]/30">
                <iframe
                  title="Hindustan Saw Mill & Wood Industries Location Map"
                  src={b.mapEmbedUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}

            <p className="font-display text-2xl text-[#494331] pt-2">{b.tagline}</p>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <EnquiryForm
              defaultCategory={params.category}
              defaultProduct={params.product}
            />
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
