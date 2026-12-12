'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { X } from 'lucide-react';
import { EnquiryForm } from '@/components/contact/EnquiryForm';

const SESSION_KEY = 'hindustan-quote-popup-shown';

export function QuotePopup({ heroRef }: { heroRef: RefObject<HTMLDivElement | null> }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    let shown = false;
    try { shown = sessionStorage.getItem(SESSION_KEY) === 'yes'; } catch { /* Storage can be unavailable. */ }
    let previousScrollY = window.scrollY;
    let previousOverflow = '';

    const restoreScroll = () => { document.documentElement.style.overflow = previousOverflow; };
    const onScroll = () => {
      const currentScrollY = window.scrollY;
      const movingDown = currentScrollY > previousScrollY;
      previousScrollY = currentScrollY;
      if (shown || !movingDown || !heroRef.current || heroRef.current.getBoundingClientRect().bottom > 100) return;
      shown = true;
      try { sessionStorage.setItem(SESSION_KEY, 'yes'); } catch { /* The popup still appears once on this page. */ }
      previousOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      dialog.showModal();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    dialog.addEventListener('close', restoreScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      dialog.removeEventListener('close', restoreScroll);
      if (dialog.open) {
        dialog.close();
        restoreScroll();
      }
    };
  }, [heroRef]);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Request a Quote"
      data-lenis-prevent
      onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      className="quote-popup m-auto max-h-[94dvh] w-[min(94vw,52rem)] overflow-y-auto rounded-xl bg-[#EAECE7] p-0 text-[#222222] shadow-2xl backdrop:bg-[#222222]/70 backdrop:backdrop-blur-sm"
    >
      <div className="relative">
        <button type="button" autoFocus onClick={() => dialogRef.current?.close()} aria-label="Close quote request" className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#494331]/25 bg-[#EAECE7] text-[#494331] hover:bg-[#DCE0D9] transition">
          <X className="h-5 w-5" />
        </button>
        <EnquiryForm compact />
      </div>
    </dialog>
  );
}
