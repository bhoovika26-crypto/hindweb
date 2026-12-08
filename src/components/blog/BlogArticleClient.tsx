'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Share2, Check } from 'lucide-react';
import type { BlogArticle } from '@/lib/cms/types';

export function BlogArticleClient({
  article,
  coverUrl,
  coverAlt,
  relatedArticles,
}: {
  article: BlogArticle;
  coverUrl: string;
  coverAlt: string;
  relatedArticles: Array<BlogArticle & { coverUrl: string }>;
}) {
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      if (total > 0) {
        setProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Extract H2 headings for Table of Contents and add anchor IDs
  const { toc, enrichedHtml } = useMemo(() => {
    const headings: Array<{ id: string; text: string }> = [];
    let idx = 0;
    const html = article.contentHtml.replace(/<h2>(.*?)<\/h2>/gi, (_match, inner) => {
      idx += 1;
      const plain = String(inner).replace(/<[^>]+>/g, '').trim();
      const id = `sec-${idx}-${plain.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 36)}`;
      headings.push({ id, text: plain });
      return `<h2 id="${id}">${inner}</h2>`;
    });
    return { toc: headings, enrichedHtml: html };
  }, [article.contentHtml]);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: article.title, url });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* Reading Progress Bar */}
      <div className="fixed top-20 left-0 right-0 z-40 h-0.5 bg-[#494331]/15">
        <div
          className="h-full bg-[#494331] transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Article Hero */}
      <section className="pt-32 pb-12 bg-[#222222] text-[#DCE0D9]">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-[#878472] mb-6 flex flex-wrap items-center gap-2">
            <Link href="/timber-suppliers-mysuru/" className="hover:text-[#DCE0D9]">Home</Link>
            <span>/</span>
            <Link href="/blog/" className="hover:text-[#DCE0D9]">Blog</Link>
            <span>/</span>
            <span className="text-[#C1BCAC] line-clamp-1">{article.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.18em] text-[#878472] mb-4">
            <span>{article.readingMinutes} min read</span>
            <span>·</span>
            <span>Hindustan Saw Mill &amp; Wood Industries</span>
          </div>

          <h1 className="font-display text-hero text-[#DCE0D9]">{article.title}</h1>

          <div className="mt-8 aspect-[16/9] overflow-hidden rounded-sm border border-[#DCE0D9]/15 bg-[#1a1a1a]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={coverUrl} alt={coverAlt} className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Article Body + TOC */}
      <section className="bg-[#DCE0D9] text-[#222222] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar TOC & Share */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-6">
              {toc.length > 0 && (
                <div className="rounded-sm border border-[#494331]/15 bg-[#EAECE7] p-6">
                  <p className="label-eyebrow text-[#878472] mb-4">In This Guide</p>
                  <ul className="space-y-2.5 text-sm">
                    {toc.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="text-[#494331] hover:text-[#222222] hover:underline leading-snug block"
                        >
                          {item.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {article.relatedProductLinks && article.relatedProductLinks.length > 0 && (
                <div className="rounded-sm border border-[#494331]/15 bg-[#EAECE7] p-6">
                  <p className="label-eyebrow text-[#878472] mb-3">Related Products</p>
                  <div className="space-y-2">
                    {article.relatedProductLinks.map((lnk) => (
                      <Link
                        key={lnk.href}
                        href={lnk.href}
                        className="flex items-center justify-between text-sm font-medium text-[#494331] hover:underline py-1"
                      >
                        <span>{lnk.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleShare}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#494331]/30 bg-[#EAECE7] py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#494331] hover:bg-[#494331] hover:text-[#DCE0D9] transition"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
                {copied ? 'Link Copied' : 'Share This Guide'}
              </button>
            </div>
          </aside>

          {/* Main Unabridged Rich Content */}
          <div className="lg:col-span-8">
            <div
              className="editorial-prose overflow-x-auto"
              dangerouslySetInnerHTML={{ __html: enrichedHtml }}
            />

            {/* CTA */}
            <div className="mt-14 rounded-sm bg-[#494331] text-[#DCE0D9] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h3 className="font-display text-3xl">Need guidance or a timber quote?</h3>
                <p className="mt-1.5 text-sm text-[#C1BCAC]">
                  Speak with our Mysuru team for honest recommendations and current stock.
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
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="bg-[#C1BCAC]/45 py-16 sm:py-20 border-t border-[#494331]/15">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <p className="label-eyebrow text-[#878472] mb-6">Continue Reading</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.id}
                  href={rel.urlPath}
                  data-cursor="READ"
                  className="group rounded-sm border border-[#494331]/15 bg-[#EAECE7] overflow-hidden flex flex-col sm:flex-row"
                >
                  <div className="sm:w-44 aspect-[16/10] sm:aspect-auto shrink-0 bg-[#222222] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={rel.coverUrl}
                      alt={rel.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#878472]">
                      {rel.readingMinutes} min read
                    </span>
                    <h3 className="font-display text-2xl text-[#494331] mt-1 group-hover:text-[#222222]">
                      {rel.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
