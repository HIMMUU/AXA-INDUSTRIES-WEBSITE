'use client';

import { useState, useCallback, KeyboardEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  PhoneCall,
  Send,
  ShieldCheck
} from 'lucide-react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { isSuccessfulEnquiryResponse } from '@/lib/enquiry-response';
import { trackEvent } from '@/lib/landing-analytics';
import {
  buildCloudinaryProductUrl,
  buildWhatsAppQuoteUrl,
  type NewProductAccent,
  type NewProductData
} from '@/lib/new-products-data';

const ACCENT_STYLES: Record<
  NewProductAccent,
  {
    eyebrow: string;
    eyebrowText: string;
    gradient: string;
    primaryBtn: string;
    thumbActive: string;
    check: string;
    badgeBorder: string;
    selection: string;
    focusRing: string;
    linkHover: string;
  }
> = {
  rose: {
    eyebrow: 'border-rose-500/25 bg-rose-500/10 text-rose-700 dark:text-rose-300',
    eyebrowText: 'text-rose-700 dark:text-rose-400',
    gradient: 'from-rose-600 via-pink-500 to-rose-500',
    primaryBtn: 'bg-rose-600 hover:bg-rose-500 shadow-rose-600/25',
    thumbActive: 'border-rose-500 ring-2 ring-rose-500/30',
    check: 'text-rose-600 dark:text-rose-400',
    badgeBorder: 'border-rose-500/20 bg-rose-500/5 text-rose-700 dark:text-rose-300',
    selection: 'selection:bg-rose-500 selection:text-white',
    focusRing: 'focus-visible:ring-rose-500',
    linkHover: 'hover:text-rose-700 dark:hover:text-rose-300'
  },
  blue: {
    eyebrow: 'border-blue-500/25 bg-blue-500/10 text-blue-700 dark:text-blue-300',
    eyebrowText: 'text-blue-700 dark:text-blue-400',
    gradient: 'from-blue-600 via-indigo-500 to-blue-500',
    primaryBtn: 'bg-blue-600 hover:bg-blue-500 shadow-blue-600/25',
    thumbActive: 'border-blue-500 ring-2 ring-blue-500/30',
    check: 'text-blue-600 dark:text-blue-400',
    badgeBorder: 'border-blue-500/20 bg-blue-500/5 text-blue-700 dark:text-blue-300',
    selection: 'selection:bg-blue-500 selection:text-white',
    focusRing: 'focus-visible:ring-blue-500',
    linkHover: 'hover:text-blue-700 dark:hover:text-blue-300'
  },
  cyan: {
    eyebrow: 'border-cyan-600/25 bg-cyan-500/10 text-cyan-800 dark:text-cyan-300',
    eyebrowText: 'text-cyan-700 dark:text-cyan-400',
    gradient: 'from-cyan-600 via-sky-600 to-blue-600',
    primaryBtn: 'bg-cyan-700 hover:bg-cyan-600 shadow-cyan-700/25',
    thumbActive: 'border-cyan-600 ring-2 ring-cyan-500/30',
    check: 'text-cyan-700 dark:text-cyan-400',
    badgeBorder: 'border-cyan-600/20 bg-cyan-500/5 text-cyan-800 dark:text-cyan-300',
    selection: 'selection:bg-cyan-600 selection:text-white',
    focusRing: 'focus-visible:ring-cyan-600',
    linkHover: 'hover:text-cyan-700 dark:hover:text-cyan-300'
  },
  slate: {
    eyebrow: 'border-neutral-400/40 bg-neutral-100 text-neutral-800 dark:border-white/15 dark:bg-white/10 dark:text-neutral-200',
    eyebrowText: 'text-neutral-700 dark:text-neutral-300',
    gradient: 'from-neutral-900 via-neutral-700 to-neutral-900 dark:from-white dark:via-neutral-200 dark:to-neutral-400',
    primaryBtn: 'bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 shadow-neutral-900/20',
    thumbActive: 'border-neutral-900 ring-2 ring-neutral-900/25 dark:border-white dark:ring-white/30',
    check: 'text-neutral-800 dark:text-neutral-200',
    badgeBorder: 'border-neutral-300 bg-neutral-50 text-neutral-800 dark:border-white/15 dark:bg-white/5 dark:text-neutral-200',
    selection: 'selection:bg-neutral-900 selection:text-white',
    focusRing: 'focus-visible:ring-neutral-700',
    linkHover: 'hover:text-blue-700 dark:hover:text-blue-300'
  }
};

export function CatalogProductDetailPage({ product }: { product: NewProductData }) {
  const styles = ACCENT_STYLES[product.accent];
  const heroSafeInitialIndex = Math.max(
    0,
    product.images.findIndex((img) => !img.thumbnailOnly)
  );
  const [activeIndex, setActiveIndex] = useState(heroSafeInitialIndex);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Quote Form state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    city: '',
    quantity: '1',
    message: ''
  });

  const activeImage = product.images[activeIndex] ?? product.images[heroSafeInitialIndex];
  const whatsappUrl = buildWhatsAppQuoteUrl(product.name);

  const selectIndex = useCallback(
    (next: number) => {
      const len = product.images.length;
      if (len === 0) return;
      const wrapped = ((next % len) + len) % len;
      setActiveIndex(wrapped);
    },
    [product.images.length]
  );

  const handleGalleryKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectIndex(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectIndex(activeIndex - 1);
    }
  };

  const handleQuoteSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setSubmissionError(null);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
      const qty = Math.max(1, parseInt(formData.quantity, 10) || 1);
      const cityNote = formData.city ? ` | City: ${formData.city}` : '';
      const response = await fetch(`${apiUrl}/v1/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim() || formData.company.trim() || 'Prospective Buyer',
          phone: formData.phone.trim(),
          email: formData.email.trim() || undefined,
          company: formData.company.trim() || undefined,
          message:
            formData.message.trim() ||
            `Quotation request for ${product.name}. Quantity: ${qty}${cityNote}`,
          quantity: qty,
          source: 'PRODUCT_DETAILS'
        })
      });
      const result: unknown = await response.json();
      if (!response.ok || !isSuccessfulEnquiryResponse(result)) {
        throw new Error('The enquiry service did not confirm the submission.');
      }
      setQuoteSubmitted(true);
      trackEvent('generate_lead', { form_id: `product-quote-${product.slug}` });
    } catch {
      setSubmissionError(
        'We could not confirm your request online right now. Please tap WhatsApp Quote or call +91 85951 56873 for an instant quotation.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={`min-h-screen bg-white text-neutral-950 transition-colors duration-300 dark:bg-[#0A0A0C] dark:text-white ${styles.selection}`}
    >
      <Navbar />

      {/* Bottom padding ensures the mobile/desktop sticky CTA bar never covers FAQ or footer */}
      <main className="pb-28 pt-24 sm:pb-24 sm:pt-28">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:space-y-20 lg:px-8">
          {/* 1. BREADCRUMB */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400"
          >
            <Link href="/" className={`transition ${styles.linkHover}`}>
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/products" className={`transition ${styles.linkHover}`}>
              Products
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`/products#${product.categorySlug}`}
              className={`transition ${styles.linkHover}`}
            >
              {product.category}
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-semibold text-neutral-900 dark:text-neutral-100">
              {product.cardTitle}
            </span>
          </nav>

          {/* 2. HERO + 3. TRUST ROW + 4. IMAGE GALLERY */}
          <section className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Content */}
            <div className="space-y-6 lg:col-span-6">
              <div
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider ${styles.eyebrow}`}
              >
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{product.eyebrow}</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-3xl font-black leading-[1.12] tracking-tight text-neutral-950 dark:text-white sm:text-4xl lg:text-[2.75rem]">
                  {product.h1}
                </h1>
                <p className="text-base font-semibold leading-snug text-neutral-800 dark:text-neutral-200 sm:text-lg">
                  {product.subheading}
                </p>
              </div>

              <p className="max-w-2xl text-sm leading-7 text-neutral-600 dark:text-neutral-300 sm:text-base">
                {product.intro}
              </p>

              {/* Quote-only pricing indicator (no invented prices) */}
              <div className="rounded-2xl border border-stone-200 bg-stone-50/80 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
                  Commercial Pricing
                </p>
                <p className="mt-1 text-lg font-extrabold text-neutral-950 dark:text-white">
                  Request Quote
                </p>
                <p className="mt-0.5 text-xs text-neutral-600 dark:text-neutral-400">
                  {product.gstNote}
                </p>
                {product.brandSupplyNote && (
                  <p className="mt-2 border-t border-stone-200 pt-2 text-xs text-neutral-600 dark:border-white/10 dark:text-neutral-400">
                    {product.brandSupplyNote}
                  </p>
                )}
              </div>

              {/* 3. TRUST ROW */}
              <ul aria-label="Assurance highlights" className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {product.trustBadges.map((badge) => (
                  <li
                    key={badge}
                    className="flex items-center gap-2 text-xs font-semibold text-neutral-800 dark:text-neutral-200 sm:text-[13px]"
                  >
                    <CheckCircle2 className={`h-4 w-4 shrink-0 ${styles.check}`} aria-hidden="true" />
                    <span>{badge}</span>
                  </li>
                ))}
              </ul>

              {/* PRIMARY CTAS */}
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-500 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0A0A0C]`}
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Get Quote on WhatsApp</span>
                </a>
                <a
                  href="#request-quote"
                  className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold text-white shadow-lg transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0A0A0C] ${styles.primaryBtn} ${styles.focusRing}`}
                >
                  <span>Request Quote</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* 4. IMAGE GALLERY (Keyboard navigable, Zero CLS) */}
            <div
              className="space-y-3 lg:col-span-6"
              onKeyDown={handleGalleryKeyDown}
              aria-label={`${product.name} image gallery`}
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-stone-200 bg-gradient-to-b from-stone-100/90 via-stone-50 to-white p-4 shadow-xl dark:border-white/10 dark:from-white/[0.06] dark:via-white/[0.03] dark:to-white/[0.02] sm:p-6">
                {activeImage && (
                  <Image
                    key={activeImage.publicId}
                    src={buildCloudinaryProductUrl(activeImage.url, 1200)}
                    alt={activeImage.alt}
                    width={activeImage.width}
                    height={activeImage.height}
                    unoptimized
                    priority={activeIndex === heroSafeInitialIndex}
                    fetchPriority={activeIndex === heroSafeInitialIndex ? 'high' : 'auto'}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="h-full w-full object-contain"
                  />
                )}

                {product.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => selectIndex(activeIndex - 1)}
                      aria-label="Previous product image"
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-stone-200/80 bg-white/90 text-neutral-900 shadow-md backdrop-blur-sm transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-white/15 dark:bg-black/60 dark:text-white dark:hover:bg-black/80"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => selectIndex(activeIndex + 1)}
                      aria-label="Next product image"
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-stone-200/80 bg-white/90 text-neutral-900 shadow-md backdrop-blur-sm transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-white/15 dark:bg-black/60 dark:text-white dark:hover:bg-black/80"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}

                <span className="absolute bottom-3 right-3 rounded-full border border-stone-200/80 bg-white/90 px-3 py-1 text-[11px] font-bold text-neutral-800 backdrop-blur-sm dark:border-white/15 dark:bg-black/65 dark:text-neutral-100">
                  {activeIndex + 1} / {product.images.length}
                </span>
              </div>

              {/* Thumbnails */}
              <div
                className="grid grid-cols-4 gap-2.5 sm:grid-cols-5"
                role="tablist"
                aria-label="Choose product image"
              >
                {product.images.map((img, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={img.publicId}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View image ${idx + 1}: ${img.alt}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`relative aspect-square overflow-hidden rounded-2xl border bg-gradient-to-b from-stone-100/90 to-white p-1.5 transition focus-visible:outline-none focus-visible:ring-2 dark:from-white/[0.06] dark:to-white/[0.02] ${
                        isActive
                          ? styles.thumbActive
                          : 'border-stone-200 opacity-80 hover:opacity-100 dark:border-white/10'
                      } ${styles.focusRing}`}
                    >
                      <Image
                        src={buildCloudinaryProductUrl(img.url, 600)}
                        alt={img.alt}
                        width={600}
                        height={600}
                        unoptimized
                        loading="lazy"
                        sizes="(max-width: 640px) 22vw, 120px"
                        className="h-full w-full object-contain"
                      />
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                Use arrow keys or tap thumbnails to switch views.
              </p>
            </div>
          </section>

          {/* 5. KEY HIGHLIGHTS GRID */}
          <section aria-labelledby="highlights-heading" className="space-y-6">
            <div className="space-y-2">
              <p className={`text-xs font-bold uppercase tracking-widest ${styles.eyebrowText}`}>
                Key Highlights
              </p>
              <h2 id="highlights-heading" className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Designed for Reliable Institutional Use
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {product.highlights.map((item, idx) => (
                <div
                  key={`${item.title ?? item.text}-${idx}`}
                  className="flex flex-col gap-2 rounded-3xl border border-stone-200 bg-stone-50/60 p-5 shadow-sm transition hover:border-stone-300 dark:border-white/10 dark:bg-[#121216]/80 dark:hover:border-white/20"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className={`mt-0.5 h-5 w-5 shrink-0 ${styles.check}`} aria-hidden="true" />
                    <div className="space-y-1">
                      {item.title && (
                        <h3 className="text-sm font-bold text-neutral-950 dark:text-white">
                          {item.title}
                        </h3>
                      )}
                      <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 6. SPECIFICATIONS TABLE + 7. BEST FOR / APPLICATIONS */}
          <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-7">
              <div className="space-y-1.5">
                <p className={`text-xs font-bold uppercase tracking-widest ${styles.eyebrowText}`}>
                  Technical Specifications
                </p>
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Specifications — {product.cardTitle}
                </h2>
              </div>

              <dl className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm dark:border-white/10 dark:bg-[#121216]">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-1 border-b border-stone-200 px-5 py-3.5 text-sm last:border-b-0 sm:grid-cols-[minmax(150px,0.75fr)_1.25fr] sm:gap-4 dark:border-white/10"
                  >
                    <dt className="font-semibold text-neutral-600 dark:text-neutral-400">
                      {spec.label}
                    </dt>
                    <dd className="font-semibold text-neutral-950 dark:text-neutral-100">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Additional dimensions, weight, and power details are confirmed in your formal quotation.
              </p>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="space-y-1.5">
                <p className={`text-xs font-bold uppercase tracking-widest ${styles.eyebrowText}`}>
                  Applications
                </p>
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Best For
                </h2>
              </div>

              <div className="rounded-3xl border border-stone-200 bg-stone-50/70 p-6 dark:border-white/10 dark:bg-[#121216]">
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {product.bestFor.map((place) => (
                    <li
                      key={place}
                      className="flex items-center gap-3 rounded-2xl border border-stone-200/80 bg-white px-4 py-3 text-sm font-semibold text-neutral-900 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-100"
                    >
                      <Building2 className={`h-4 w-4 shrink-0 ${styles.check}`} aria-hidden="true" />
                      <span>{place}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 8. SEO GUIDE SECTION */}
          <section className="rounded-3xl border border-stone-200 bg-stone-50/80 p-6 dark:border-white/10 dark:bg-[#121216] sm:p-10">
            <div className="max-w-3xl space-y-4">
              <p className={`text-xs font-bold uppercase tracking-widest ${styles.eyebrowText}`}>
                Buying Guide
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight text-neutral-950 dark:text-white sm:text-3xl">
                {product.seoGuideHeading}
              </h2>
              <p className="text-sm leading-7 text-neutral-700 dark:text-neutral-300 sm:text-base sm:leading-8">
                {product.seoGuideCopy}
              </p>
            </div>
          </section>

          {/* 9. FAQ ACCORDION (Matches FAQPage schema verbatim) */}
          <section aria-labelledby="faq-heading" className="mx-auto max-w-4xl space-y-6">
            <div className="space-y-1.5 text-center">
              <p className={`text-xs font-bold uppercase tracking-widest ${styles.eyebrowText}`}>
                Frequently Asked Questions
              </p>
              <h2 id="faq-heading" className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Answers Before You Request a Quote
              </h2>
            </div>

            <div className="space-y-3">
              {product.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                const panelId = `faq-panel-${product.slug}-${idx}`;
                return (
                  <div
                    key={faq.q}
                    className="overflow-hidden rounded-2xl border border-stone-200 bg-white dark:border-white/10 dark:bg-[#121216]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-neutral-950 transition hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset dark:text-white dark:hover:bg-white/[0.03] sm:px-6 sm:text-base ${styles.focusRing}`}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <div
                      id={panelId}
                      role="region"
                      className={`px-5 pb-5 text-sm leading-7 text-neutral-700 dark:text-neutral-300 sm:px-6 ${
                        isOpen ? 'block' : 'hidden'
                      }`}
                    >
                      {faq.a}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 10. RELATED PRODUCTS */}
          <section aria-labelledby="related-heading" className="space-y-6">
            <div className="space-y-1.5">
              <p className={`text-xs font-bold uppercase tracking-widest ${styles.eyebrowText}`}>
                Compare &amp; Explore
              </p>
              <h2 id="related-heading" className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Related Equipment
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {product.relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group flex flex-col justify-between gap-3 rounded-3xl border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-lg dark:border-white/10 dark:bg-[#121216]"
                >
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-bold leading-snug text-neutral-950 transition group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-300">
                      {link.label}
                    </h3>
                    {link.note && (
                      <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                        {link.note}
                      </p>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-blue-300">
                    Explore
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* REQUEST QUOTE ANCHOR SECTION */}
          <section
            id="request-quote"
            className="scroll-mt-28 rounded-3xl border border-stone-200 bg-stone-50 p-6 shadow-sm dark:border-white/10 dark:bg-[#121216] sm:p-10"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <p className={`text-xs font-bold uppercase tracking-widest ${styles.eyebrowText}`}>
                  Direct Quotation
                </p>
                <h2 className="text-2xl font-extrabold tracking-tight text-neutral-950 dark:text-white sm:text-3xl">
                  Request a Quote for {product.cardTitle}
                </h2>
                <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-300">
                  Share your organisation, city, and required quantity. AXA Industries will reply with current pricing, applicable GST, and pan-India delivery terms.
                </p>
                <div className="space-y-2.5 pt-2 text-sm font-semibold">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-emerald-700 hover:underline dark:text-emerald-400"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp: +91 85951 56873</span>
                  </a>
                  <a
                    href="tel:+918595156873"
                    className="flex items-center gap-2.5 text-neutral-800 hover:underline dark:text-neutral-200"
                  >
                    <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Call: +91 85951 56873 / +91 8076496709</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                {quoteSubmitted ? (
                  <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 dark:text-emerald-400" />
                    <h3 className="mt-3 text-lg font-extrabold text-neutral-950 dark:text-white">
                      Quotation Request Received
                    </h3>
                    <p className="mt-1 text-sm text-neutral-700 dark:text-neutral-300">
                      Thank you. Our team will reach out shortly with pricing for {product.name}.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleQuoteSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="space-y-1.5 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                      Full Name *
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder-neutral-400 focus:border-blue-500 focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
                      />
                    </label>
                    <label className="space-y-1.5 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                      Phone / WhatsApp *
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder-neutral-400 focus:border-blue-500 focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
                      />
                    </label>
                    <label className="space-y-1.5 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                      Organisation / School / Business
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Organisation name"
                        className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder-neutral-400 focus:border-blue-500 focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
                      />
                    </label>
                    <label className="space-y-1.5 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                      City &amp; State
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="e.g. New Delhi"
                        className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder-neutral-400 focus:border-blue-500 focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
                      />
                    </label>
                    <label className="space-y-1.5 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                      Work Email (optional)
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@organisation.com"
                        className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder-neutral-400 focus:border-blue-500 focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
                      />
                    </label>
                    <label className="space-y-1.5 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                      Quantity Required
                      <input
                        type="number"
                        min={1}
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                        className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 focus:border-blue-500 focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
                      />
                    </label>
                    <label className="space-y-1.5 text-xs font-semibold text-neutral-700 dark:text-neutral-300 sm:col-span-2">
                      Notes / Installation Requirements
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder={`Tell us about your requirement for ${product.cardTitle}`}
                        className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder-neutral-400 focus:border-blue-500 focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
                      />
                    </label>

                    {submissionError && (
                      <p role="alert" className="text-xs font-semibold text-red-600 dark:text-red-400 sm:col-span-2">
                        {submissionError}
                      </p>
                    )}

                    <div className="sm:col-span-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white shadow-lg transition disabled:opacity-60 sm:w-auto ${styles.primaryBtn}`}
                      >
                        <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{isSubmitting ? 'Sending...' : 'Request Quote'}</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </section>

          {/* COMPLIANCE FOOTER NOTICE (required for Cigarette Vending Machine) */}
          {product.complianceNotice && (
            <aside
              aria-label="Compliance notice"
              className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-5 py-4 text-center text-xs font-semibold text-amber-900 dark:text-amber-200 sm:text-sm"
            >
              {product.complianceNotice}
            </aside>
          )}
        </div>
      </main>

      <Footer />

      {/* 11. STICKY BOTTOM CTA BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-stone-200 bg-white/95 px-4 py-2.5 backdrop-blur-xl shadow-2xl dark:border-white/10 dark:bg-[#0F0F14]/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div className="hidden min-w-0 md:block">
            <p className="truncate text-xs font-bold text-neutral-950 dark:text-white">
              {product.name}
            </p>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
              {product.gstNote}
            </p>
          </div>
          <div className="flex w-full items-center justify-end gap-2 sm:w-auto">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-500 sm:flex-none"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Get Quote on WhatsApp</span>
            </a>
            <a
              href="#request-quote"
              className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white shadow-sm transition ${styles.primaryBtn}`}
            >
              <Send className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Request Quote</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
