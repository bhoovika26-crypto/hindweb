import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PublicShell } from '@/components/public/PublicShell';

export default function NotFound() {
  return (
    <PublicShell>
      <section className="min-h-[82vh] bg-[#222222] text-[#DCE0D9] flex items-center py-32">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <p className="label-eyebrow text-[#878472]">404 · Page Not Found</p>
          <h1 className="font-display text-hero mt-4 text-[#DCE0D9]">
            This grain leads elsewhere.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#C1BCAC] max-w-xl mx-auto">
            The page you are looking for may have moved or does not exist. Explore our Mysuru
            timber catalogue or return to the homepage.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/timber-suppliers-mysuru/"
              className="inline-flex items-center gap-2 rounded-full bg-[#DCE0D9] text-[#222222] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em]"
            >
              Return Home <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/products/timber-plywood/"
              className="inline-flex items-center gap-2 rounded-full border border-[#DCE0D9]/35 text-[#DCE0D9] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em]"
            >
              View Products
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
