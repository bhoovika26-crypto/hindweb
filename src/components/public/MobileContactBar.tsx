'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Phone, MessageCircle, FileText, ArrowUp } from 'lucide-react';

export function MobileContactBar({
  phone,
  whatsappNumber,
}: {
  phone: string;
  whatsappNumber?: string;
}) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const validWa = whatsappNumber && whatsappNumber.replace(/\D/g, '').length >= 10
    ? whatsappNumber.replace(/\D/g, '')
    : '';

  return (
    <>
      {/* Desktop Scroll-to-Top */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="hidden lg:flex fixed bottom-6 right-6 z-40 h-11 w-11 items-center justify-center rounded-full bg-[#494331] text-[#DCE0D9] shadow-lg hover:bg-[#222222] transition"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      {/* Mobile Sticky Contact Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#222222] text-[#DCE0D9] border-t border-[#494331]/40 px-3 py-2.5">
        <div className={`grid gap-2 ${validWa ? 'grid-cols-3' : 'grid-cols-2'}`}>
          <a
            href={`tel:${phone.replace(/\s+/g, '')}`}
            className="flex items-center justify-center gap-1.5 rounded-full border border-[#DCE0D9]/25 py-2.5 text-xs font-semibold uppercase tracking-wider"
          >
            <Phone className="h-3.5 w-3.5" /> Call
          </a>
          {validWa && (
            <a
              href={`https://wa.me/${validWa}?text=${encodeURIComponent('Hello Hindustan Saw Mill & Wood Industries, I would like to enquire about timber.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-full border border-[#DCE0D9]/25 py-2.5 text-xs font-semibold uppercase tracking-wider"
            >
              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
            </a>
          )}
          <Link
            href="/contact-us/#enquiry-form"
            className="flex items-center justify-center gap-1.5 rounded-full bg-[#DCE0D9] text-[#222222] py-2.5 text-xs font-semibold uppercase tracking-wider"
          >
            <FileText className="h-3.5 w-3.5" /> Get a Quote
          </Link>
        </div>
      </div>
    </>
  );
}
