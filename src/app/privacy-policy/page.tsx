import type { Metadata } from 'next';
import Link from 'next/link';
import { PublicShell } from '@/components/public/PublicShell';
import { readCmsStore } from '@/lib/cms/store';

export const metadata: Metadata = {
  title: 'Privacy Policy | Hindustan Saw Mill & Wood Industries',
  description: 'Privacy policy for Hindustan Saw Mill & Wood Industries, Mysuru.',
  alternates: { canonical: '/privacy-policy/' },
};

export default async function PrivacyPolicyPage() {
  const store = await readCmsStore();

  return (
    <PublicShell>
      <section className="pt-32 pb-14 bg-[#222222] text-[#DCE0D9]">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-[#878472] mb-6 flex items-center gap-2">
            <Link href="/timber-suppliers-mysuru/" className="hover:text-[#DCE0D9]">Home</Link>
            <span>/</span>
            <span className="text-[#C1BCAC]">Privacy Policy</span>
          </nav>
          <h1 className="font-display text-hero text-[#DCE0D9]">Privacy Policy</h1>
        </div>
      </section>

      <section className="bg-[#DCE0D9] text-[#222222] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 editorial-prose">
          <p>
            <strong>{store.business.companyName}</strong> respects your privacy and is committed to
            protecting the personal information you share when requesting timber quotations or
            contacting our Mysuru office.
          </p>
          <h2>1. Information We Collect</h2>
          <p>
            When you submit an enquiry form on our website, we collect your name, mobile number,
            email address, product requirements, delivery location, and any optional reference
            documents you choose to attach.
          </p>
          <h2>2. How We Use Your Information</h2>
          <p>
            Your enquiry details are used strictly by authorised team members at{' '}
            {store.business.companyName} to prepare quotations, confirm stock availability, and
            coordinate timber delivery. We do not sell or rent your contact details to third
            parties.
          </p>
          <h2>3. Data Security</h2>
          <p>
            Customer enquiries are stored privately and accessed only by authenticated
            administrators.
          </p>
          <h2>4. Contact</h2>
          <p>
            For questions regarding your enquiry data, contact us at{' '}
            <a href={`mailto:${store.business.email}`} className="underline">
              {store.business.email}
            </a>{' '}
            or visit us at {store.business.address}
          </p>
        </div>
      </section>
    </PublicShell>
  );
}
