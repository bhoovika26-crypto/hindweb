import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';
import type { BusinessSettings } from '@/lib/cms/types';
import { getPublicMediaUrl } from '@/lib/supabase/public-media';
import { StorageImage } from './StorageImage';

export function Footer({
  business,
  footerNote,
}: {
  business: BusinessSettings;
  footerNote: string;
}) {
  return (
    <footer className="bg-[#222222] text-[#DCE0D9] border-t border-[#494331]/40 pb-20 lg:pb-0">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-[#DCE0D9]/12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <StorageImage
                src={getPublicMediaUrl('/brand/monogram-light.png')}
                fallbackSrc="/brand/monogram-light.png"
                alt=""
                className="h-14 w-auto object-contain shrink-0"
              />
              <div>
                <p className="label-eyebrow text-[#878472]">Est. {business.establishedYear} · Mysuru</p>
                <h2 className="font-display text-2xl sm:text-3xl mt-1 text-[#DCE0D9] leading-tight">
                  {business.companyName}
                </h2>
              </div>
            </div>
            <p className="mt-4 text-sm text-[#C1BCAC] max-w-md leading-relaxed">
              {footerNote || business.tagline}
            </p>
            {(business.instagramUrl || business.facebookUrl) && (
              <div className="mt-6 flex items-center gap-4 text-xs uppercase tracking-[0.18em] text-[#C1BCAC]">
                {business.instagramUrl && (
                  <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#DCE0D9]">
                    Instagram
                  </a>
                )}
                {business.facebookUrl && (
                  <a href={business.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#DCE0D9]">
                    Facebook
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <p className="label-eyebrow text-[#878472] mb-4">Navigation</p>
            <ul className="space-y-2.5 text-sm text-[#C1BCAC]">
              <li><Link href="/timber-suppliers-mysuru/" className="hover:text-[#DCE0D9] transition">Home</Link></li>
              <li><Link href="/about-us/" className="hover:text-[#DCE0D9] transition">About Us</Link></li>
              <li><Link href="/products/timber-plywood/" className="hover:text-[#DCE0D9] transition">Our Products</Link></li>
              <li><Link href="/blog/" className="hover:text-[#DCE0D9] transition">Blog</Link></li>
              <li><Link href="/faqs/" className="hover:text-[#DCE0D9] transition">FAQs</Link></li>
              <li><Link href="/contact-us/" className="hover:text-[#DCE0D9] transition">Contact Us</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="label-eyebrow text-[#878472] mb-4">Products</p>
            <ul className="space-y-2.5 text-sm text-[#C1BCAC]">
              <li><Link href="/products/timber-round-logs/" className="hover:text-[#DCE0D9] transition">Timber Round Logs</Link></li>
              <li><Link href="/products/wooden-planks-sawn-timber/" className="hover:text-[#DCE0D9] transition">Wooden Planks</Link></li>
              <li><Link href="/products/construction-materials/" className="hover:text-[#DCE0D9] transition">Construction Materials</Link></li>
              <li><Link href="/products/shuttering-plywood/readyboards/" className="hover:text-[#DCE0D9] transition">Shuttering Plywood &amp; Readyboards</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="label-eyebrow text-[#878472] mb-4">Visit &amp; Contact</p>
            <ul className="space-y-3 text-sm text-[#C1BCAC]">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 mt-0.5 text-[#878472] shrink-0" />
                <div>
                  <a href={`tel:${business.phonePrimary.replace(/\s+/g, '')}`} className="block hover:text-[#DCE0D9]">
                    {business.phonePrimary}
                  </a>
                  <a href={`tel:${business.phoneSecondary.replace(/\s+/g, '')}`} className="block hover:text-[#DCE0D9]">
                    {business.phoneSecondary}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 mt-0.5 text-[#878472] shrink-0" />
                <a href={`mailto:${business.email}`} className="hover:text-[#DCE0D9] break-all">
                  {business.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 text-[#878472] shrink-0" />
                <span>{business.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#878472]">
          <p>© {new Date().getFullYear()} {business.companyName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy/" className="hover:text-[#DCE0D9] transition">
              Privacy Policy
            </Link>
            <Link href="/admin/login/" className="hover:text-[#DCE0D9] transition">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
