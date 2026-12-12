'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import type { ProductCategory } from '@/lib/cms/types';
import { getPublicMediaUrl } from '@/lib/supabase/public-media';
import { StorageImage } from './StorageImage';

export interface NavbarProps {
  companyName: string;
  logoUrl?: string;
  promotionalBanner?: string;
  isHomeHero?: boolean;
  categories?: Array<ProductCategory & { imageUrl: string }>;
}

export function Navbar({
  companyName,
  logoUrl,
  promotionalBanner,
  isHomeHero = false,
  categories = [],
}: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const transparent = isHomeHero && !scrolled;
  const monogram = transparent ? '/brand/monogram-light.png' : '/brand/monogram-dark.png';

  return (
    <header
      data-curtain-nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        transparent
          ? 'bg-transparent text-[#DCE0D9]'
          : 'bg-[#DCE0D9]/95 text-[#222222] backdrop-blur-md border-b border-[#494331]/15 shadow-sm'
      }`}
    >
      {promotionalBanner && (
        <div className="bg-[#494331] text-[#DCE0D9] text-center text-xs tracking-wider py-1.5 px-4">
          {promotionalBanner}
        </div>
      )}

      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-20 flex items-center justify-between">
        <Link
          href="/timber-suppliers-mysuru/"
          className="flex items-center gap-3.5 group"
          aria-label={companyName}
        >
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoUrl} alt={companyName} className="h-11 w-auto object-contain" />
          ) : (
            <StorageImage
              src={getPublicMediaUrl(monogram)}
              fallbackSrc={monogram}
              alt=""
              className="h-10 sm:h-11 w-auto object-contain shrink-0 transition-opacity duration-300"
            />
          )}
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg sm:text-xl font-semibold tracking-wide">
              HINDUSTAN
            </span>
            <span
              className={`text-[9px] tracking-[0.22em] uppercase mt-1 ${
                transparent ? 'text-[#C1BCAC]' : 'text-[#878472]'
              }`}
            >
              Saw Mill &amp; Wood Industries
            </span>
          </div>
        </Link>

        {/* Desktop Nav — Direct Links (No Popup) */}
        <nav className="premium-nav hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide">
          <Link href="/timber-suppliers-mysuru/" className="hover:opacity-70 transition">
            Home
          </Link>
          <Link href="/about-us/" className="hover:opacity-70 transition">
            About Us
          </Link>
          <Link href="/products/timber-plywood/" className="hover:opacity-70 transition">
            Products
          </Link>
          <Link href="/blog/" className="hover:opacity-70 transition">
            Blog
          </Link>
          <Link href="/faqs/" className="hover:opacity-70 transition">
            FAQs
          </Link>
          <Link href="/contact-us/" className="hover:opacity-70 transition">
            Contact
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="/contact-us/#enquiry-form"
            data-magnetic
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition ${
              transparent
                ? 'bg-[#DCE0D9] text-[#222222] hover:bg-[#C1BCAC]'
                : 'bg-[#494331] text-[#DCE0D9] hover:bg-[#222222]'
            }`}
          >
            Get a Quote <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-current/25"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Full-Screen Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-20 z-40 bg-[#222222] text-[#DCE0D9] overflow-y-auto px-6 py-8 flex flex-col justify-between">
          <nav className="flex flex-col gap-5 font-display text-3xl">
            <Link href="/timber-suppliers-mysuru/" className="border-b border-[#DCE0D9]/15 pb-3">
              Home
            </Link>
            <Link href="/about-us/" className="border-b border-[#DCE0D9]/15 pb-3">
              About Us
            </Link>
            <div className="border-b border-[#DCE0D9]/15 pb-4">
              <Link href="/products/timber-plywood/" className="block mb-3">
                Products
              </Link>
              {categories.length > 0 && (
                <div className="grid grid-cols-1 gap-2 pl-3 font-sans-ui text-sm text-[#C1BCAC]">
                  {categories.map((c) => (
                    <Link key={c.id} href={c.slug} className="py-1 hover:text-[#DCE0D9]">
                      → {c.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link href="/blog/" className="border-b border-[#DCE0D9]/15 pb-3">
              Blog
            </Link>
            <Link href="/faqs/" className="border-b border-[#DCE0D9]/15 pb-3">
              FAQs
            </Link>
            <Link href="/contact-us/" className="border-b border-[#DCE0D9]/15 pb-3">
              Contact
            </Link>
          </nav>

          <div className="mt-8 pt-6 border-t border-[#DCE0D9]/15">
            <Link
              href="/contact-us/#enquiry-form"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#DCE0D9] text-[#222222] py-3.5 text-xs font-semibold uppercase tracking-[0.18em]"
            >
              Get a Quote <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
