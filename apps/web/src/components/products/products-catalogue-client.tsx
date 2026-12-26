'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useQuery } from '@tanstack/react-query';
import type { Product } from '@axa/types';
import { formatCurrency } from '@axa/utils';
import { Search, ArrowRight, Package, ArrowUpDown, Download, FileText } from 'lucide-react';
import { ApiUrlConfigurationError, getApiBaseUrl } from '@/lib/api-url';
import { catalogFallbackProducts, mergeCatalogProducts } from '@/lib/catalog-products';
import {
  NEW_PRODUCTS,
  NEW_PRODUCT_CATEGORIES,
  NEW_PRODUCT_SLUGS,
  buildCloudinaryProductUrl,
  type NewProductData
} from '@/lib/new-products-data';
import {
  CatalogProductImage,
  getCloudinaryProductImageUrl
} from '@/components/products/catalog-product-image';
import { AddToCartButton } from '@/components/products/add-to-cart-button';

const CATEGORY_BROCHURES = [
  {
    title: 'Sanitary Napkin Vending Machine Catalog',
    desc: 'Automatic Coin & UPI QR Vending Machine Specifications',
    url: '/documents/axa-vending-machine-catalog.pdf',
    filename: 'AXA-Sanitary-Napkin-Vending-Machine-Catalog.pdf',
    color: 'border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-400'
  },
  {
    title: 'Sanitary Napkin & Mask Incinerator Catalog',
    desc: 'SND 500 Compact 2500W Smokeless Electric Incinerators',
    url: '/documents/axa-incinerator-catalog.pdf',
    filename: 'AXA-Sanitary-Napkin-Incinerator-Catalog.pdf',
    color: 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-400'
  },
  {
    title: 'Swachh Toilet Feedback Machine Catalog',
    desc: 'App-Based Live CSAT Washroom Cleanliness Feedback System',
    url: '/documents/axa-feedback-machine-catalog.pdf',
    filename: 'AXA-Toilet-Feedback-Machine-Catalog.pdf',
    color: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-400'
  },
  {
    title: 'Solid Waste Incinerator (SWI) Catalog',
    desc: 'SWI 3kW & 4.5kW Dry Waste, PPE Kit & Medical Waste Incinerators',
    url: '/documents/axa-solid-waste-incinerator-catalog.pdf',
    filename: 'AXA-Solid-Waste-Incinerator-Catalog.pdf',
    color: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-800 dark:text-cyan-400'
  }
];

function isQuoteOnly(p: Pick<Product, 'id' | 'slug'>): boolean {
  return p.id === 'fallback-stainless-snd-100' || NEW_PRODUCT_SLUGS.has(p.slug);
}

function NewProductCard({ product }: { product: NewProductData }) {
  const heroImg = product.images.find((img) => !img.thumbnailOnly) ?? product.images[0];
  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-stone-200 bg-white p-5 text-left shadow-lg transition-all duration-300 hover:border-blue-500/40 hover:shadow-xl dark:border-white/10 dark:bg-[#121216]/70">
      <Link
        href={`/products/${product.slug}`}
        prefetch={true}
        aria-label={`View ${product.name}`}
        className="relative mb-4 flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border border-stone-200/80 bg-gradient-to-b from-stone-100/90 via-stone-50 to-white p-3 dark:border-white/10 dark:from-white/[0.06] dark:to-white/[0.02]"
      >
        {heroImg && (
          <Image
            src={buildCloudinaryProductUrl(heroImg.url, 600)}
            alt={heroImg.alt}
            width={600}
            height={600}
            unoptimized
            loading="lazy"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/65 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
          {product.brand === 'Voltas' ? 'Supplied by AXA' : 'AXA Industries'}
        </span>
      </Link>

      <div className="flex-1 space-y-2">
        <p className="text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
          {product.category}
        </p>
        <h3 className="line-clamp-2 text-base font-bold leading-snug text-neutral-900 transition group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
          <Link href={`/products/${product.slug}`}>{product.cardTitle}</Link>
        </h3>
        <p className="line-clamp-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
          {product.cardSummary}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-4 dark:border-white/10">
        <div>
          <span className="block text-[10px] font-bold uppercase text-neutral-500">Pricing</span>
          <span className="text-sm font-extrabold text-neutral-900 dark:text-white">
            Request Quote
          </span>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-blue-600 px-3 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-white/5"
        >
          {product.cardCta}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function ProductsCatalogueClient() {
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortBy, setSortBy] = useState('createdAt-desc');

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 250);
    return () => clearTimeout(timer);
  }, [search]);

  const [by, order] = sortBy.split('-');

  const { data, error } = useQuery<{ items: Product[] }>({
    queryKey: ['storefront-products', debouncedSearch, by, order],
    initialData: { items: catalogFallbackProducts },
    queryFn: async () => {
      try {
        const params = new URLSearchParams({
          page: '1',
          limit: '100',
          ...(debouncedSearch && { q: debouncedSearch }),
          sortBy: by,
          sortOrder: order
        });
        const apiUrl = getApiBaseUrl();
        const res = await fetch(`${apiUrl}/v1/products/published?${params.toString()}`, {
          signal: AbortSignal.timeout(1500)
        });
        const json = await res.json();
        if (json.data?.length > 0) {
          const mergedItems = mergeCatalogProducts(json.data);
          const matchingItems = debouncedSearch
            ? mergedItems.filter((item) =>
                `${item.name} ${item.shortDescription} ${item.description}`
                  .toLowerCase()
                  .includes(debouncedSearch.toLowerCase())
              )
            : mergedItems;
          return { items: matchingItems };
        }
      } catch (err) {
        if (err instanceof ApiUrlConfigurationError) throw err;
      }

      const filtered = debouncedSearch
        ? catalogFallbackProducts.filter((item) =>
            `${item.name} ${item.shortDescription} ${item.description}`
              .toLowerCase()
              .includes(debouncedSearch.toLowerCase())
          )
        : catalogFallbackProducts;

      return { items: filtered };
    }
  });

  const existingProducts = useMemo(() => {
    const items = (data?.items || catalogFallbackProducts).filter(
      (item) => !NEW_PRODUCT_SLUGS.has(item.slug)
    );
    if (sortBy === 'price-desc') return [...items].sort((a, b) => Number(b.price) - Number(a.price));
    if (sortBy === 'price-asc') return [...items].sort((a, b) => Number(a.price) - Number(b.price));
    return items;
  }, [data?.items, sortBy]);

  const filteredNewProducts = useMemo(() => {
    if (!debouncedSearch) return NEW_PRODUCTS;
    const q = debouncedSearch.toLowerCase();
    return NEW_PRODUCTS.filter((p) =>
      `${p.name} ${p.cardTitle} ${p.cardSummary} ${p.category} ${p.brand} ${p.intro} ${p.seo.primaryKeyword}`
        .toLowerCase()
        .includes(q)
    );
  }, [debouncedSearch]);

  const hasSearch = debouncedSearch.trim().length > 0;
  const totalMatches = existingProducts.length + filteredNewProducts.length;

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
      {error instanceof ApiUrlConfigurationError && (
        <p role="alert" className="mb-6 text-sm text-red-600">
          {error.message}
        </p>
      )}

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 dark:border-white/10 md:flex-row md:items-end">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-500">
            Flagship Brand AXA CLUB
          </span>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
            Smart Hygiene, Water Coolers &amp; Vending Solutions
          </h1>
          <p className="mt-1.5 max-w-2xl text-xs text-neutral-600 dark:text-neutral-400 sm:text-sm">
            Browse sanitary napkin vending machines, 2-in-1 combo dispensers, SND incinerators, Voltas commercial water coolers (80 L to 150 L), washroom feedback terminals, solid waste incinerators, and EcoVend cloth bag dispensers.
          </p>
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              aria-label="Search product catalogue"
              placeholder="Search catalogue..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-2xl border border-neutral-200 bg-neutral-50 py-2.5 pl-10 pr-4 text-xs text-neutral-900 placeholder-neutral-400 shadow-sm focus:border-blue-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
            />
          </div>

          <div className="relative flex w-full items-center sm:w-auto">
            <ArrowUpDown className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-neutral-400" />
            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full cursor-pointer appearance-none rounded-2xl border border-neutral-200 bg-neutral-50 py-2.5 pl-9 pr-8 text-xs text-neutral-900 shadow-sm focus:outline-none dark:border-white/10 dark:bg-neutral-900 dark:text-neutral-200"
            >
              <option value="createdAt-desc">Newest First</option>
              <option value="createdAt-asc">Oldest First</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="price-asc">Price: Low to High</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Quick Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {[
          { label: 'All Equipment', value: '', activeStyle: 'bg-blue-600 border-blue-600 text-white' },
          { label: 'Combo Machines', value: 'Combo', activeStyle: 'bg-rose-600 border-rose-600 text-white' },
          { label: 'Water Coolers (Voltas)', value: 'Water Cooler', activeStyle: 'bg-cyan-700 border-cyan-700 text-white' },
          { label: 'Sanitary Vending', value: 'Vending', activeStyle: 'bg-blue-600 border-blue-600 text-white' },
          { label: 'SND Incinerators', value: 'Incinerator', activeStyle: 'bg-rose-600 border-rose-600 text-white' },
          { label: 'Swachh Feedback', value: 'Feedback', activeStyle: 'bg-indigo-600 border-indigo-600 text-white' },
          { label: 'Solid Waste SWI', value: 'Solid Waste', activeStyle: 'bg-cyan-700 border-cyan-700 text-white' },
          { label: 'Cloth Bag Dispensers', value: 'Cloth Bag', activeStyle: 'bg-[#B5AD9A] border-[#B5AD9A] text-black font-bold' },
          { label: 'Cigarette Vending', value: 'Cigarette', activeStyle: 'bg-neutral-900 border-neutral-900 text-white dark:bg-white dark:text-neutral-950' }
        ].map((cat) => {
          const isActive =
            (search === '' && cat.value === '') ||
            (cat.value !== '' && search.toLowerCase().includes(cat.value.toLowerCase()));
          return (
            <button
              key={cat.label}
              type="button"
              onClick={() => setSearch(cat.value)}
              className={`shrink-0 rounded-2xl border px-4 py-2 text-xs font-semibold transition ${
                isActive
                  ? `${cat.activeStyle} shadow-md`
                  : 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-blue-500/40 dark:border-white/10 dark:bg-white/5 dark:text-neutral-300'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Category Jump Links + Buying Guides */}
      <nav aria-label="Category sections and buying guides" className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
        <a href="#commercial-water-coolers" className="font-semibold text-cyan-800 hover:underline dark:text-cyan-300">
          Commercial Water Coolers (Voltas)
        </a>
        <a href="#combo-machines" className="font-semibold text-rose-700 hover:underline dark:text-rose-300">
          2-in-1 Combo Machine
        </a>
        <a href="#sanitary-napkin-vending" className="font-semibold text-blue-700 hover:underline dark:text-blue-300">
          60 &amp; 100 Pad Vending Machines
        </a>
        <a href="#vending-machines" className="font-semibold text-neutral-800 hover:underline dark:text-neutral-200">
          Vending Machines
        </a>
        <span className="text-neutral-300 dark:text-white/15" aria-hidden="true">|</span>
        <Link href="/sanitary-napkin-vending-machine" className="font-semibold text-blue-700 hover:underline dark:text-blue-300">
          Sanitary napkin vending guide
        </Link>
        <Link href="/sanitary-napkin-vending-machine-price" className="font-semibold text-blue-700 hover:underline dark:text-blue-300">
          Vending price guide
        </Link>
        <Link href="/sanitary-napkin-incinerator" className="font-semibold text-blue-700 hover:underline dark:text-blue-300">
          Disposal guide
        </Link>
        <Link href="/menstrual-waste-management" className="font-semibold text-blue-700 hover:underline dark:text-blue-300">
          Waste planning
        </Link>
      </nav>

      {/* No results state */}
      {totalMatches === 0 && (
        <div className="space-y-3 rounded-3xl border border-dashed border-neutral-200 bg-neutral-50 p-16 text-center text-neutral-500 dark:border-white/10 dark:bg-white/5">
          <Package className="mx-auto h-10 w-10 text-neutral-400" />
          <h2 className="text-base font-bold text-neutral-900 dark:text-white">
            No Matching Products Found
          </h2>
          <p className="mx-auto max-w-sm text-xs text-neutral-500">
            Try refining your search term or reset filters.
          </p>
          <button
            type="button"
            onClick={() => setSearch('')}
            className="mt-2 inline-flex items-center rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-500"
          >
            Show All Equipment
          </button>
        </div>
      )}

      {/* NEW CATEGORY SECTIONS (Crawlable SSR HTML) */}
      {!hasSearch ? (
        <div className="space-y-14">
          {NEW_PRODUCT_CATEGORIES.map((category) => {
            const categoryProducts = NEW_PRODUCTS.filter(
              (p) => p.categorySlug === category.slug
            );
            return (
              <section
                key={category.slug}
                id={category.slug}
                className="scroll-mt-28 space-y-5"
              >
                <div className="border-b border-stone-200 pb-3 dark:border-white/10">
                  <h2 className="text-xl font-extrabold tracking-tight text-neutral-950 dark:text-white sm:text-2xl">
                    {category.title}
                  </h2>
                  <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400 sm:text-sm">
                    {category.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {categoryProducts.map((product) => (
                    <NewProductCard key={product.slug} product={product} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        filteredNewProducts.length > 0 && (
          <section className="space-y-5">
            <h2 className="text-xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
              Matching New Products
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredNewProducts.map((product) => (
                <NewProductCard key={product.slug} product={product} />
              ))}
            </div>
          </section>
        )
      )}

      {/* CORE HYGIENE & WASTE MANAGEMENT CATALOGUE */}
      {existingProducts.length > 0 && (
        <section id="core-hygiene-equipment" className="scroll-mt-28 space-y-5">
          <div className="border-b border-stone-200 pb-3 dark:border-white/10">
            <h2 className="text-xl font-extrabold tracking-tight text-neutral-950 dark:text-white sm:text-2xl">
              Core Hygiene &amp; Waste-Management Equipment
            </h2>
            <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400 sm:text-sm">
              Established AXA CLUB vending machines, SND incinerators, feedback kiosks, solid waste incinerators, and cloth bag dispensers.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {existingProducts.map((p) => {
              const quoteOnly = isQuoteOnly(p);
              return (
                <article
                  key={p.id}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-stone-200 bg-white p-5 text-left shadow-lg transition-all duration-300 hover:border-blue-500/40 hover:shadow-xl dark:border-white/10 dark:bg-[#121216]/60"
                >
                  <Link
                    href={`/products/${p.slug}`}
                    prefetch={true}
                    aria-label={`View ${p.name}`}
                    className="relative mb-4 flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border border-stone-200/80 bg-gradient-to-b from-stone-100/90 via-stone-50 to-white p-3 dark:border-white/10 dark:from-white/[0.06] dark:to-white/[0.02]"
                  >
                    <CatalogProductImage
                      src={getCloudinaryProductImageUrl(p)}
                      alt={p.name}
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/60 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                      Factory Direct
                    </span>
                  </Link>

                  <div className="flex-1 space-y-2">
                    <h3 className="line-clamp-2 text-base font-bold text-neutral-900 transition group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                      <Link href={`/products/${p.slug}`}>{p.name}</Link>
                    </h3>
                    <p className="line-clamp-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {p.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-4 dark:border-white/10">
                    <div>
                      <span className="block text-[10px] font-bold uppercase text-neutral-500">
                        {quoteOnly ? 'Pricing' : 'Indicative Price · Excl. GST'}
                      </span>
                      <span className="text-sm font-extrabold text-neutral-900 dark:text-white">
                        {quoteOnly ? 'Quote on Request' : formatCurrency(p.price)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        href={`/products/${p.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline dark:text-blue-300"
                      >
                        Details <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      {p.id.startsWith('fallback-') || quoteOnly ? (
                        <Link
                          href={`/contact?product=${encodeURIComponent(p.name)}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-blue-600 px-3 py-2 text-xs font-bold text-blue-700 hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-white/5"
                        >
                          Request quote
                        </Link>
                      ) : (
                        <AddToCartButton product={p} className="!rounded-lg !px-3 !py-2 !text-xs" />
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Category Download Center (PDF Brochures) */}
      <div className="space-y-6 rounded-3xl border border-neutral-200 bg-neutral-50/80 p-6 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-[#121216]/60 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-4 dark:border-white/10 sm:flex-row sm:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Institutional Download Center
            </span>
            <h2 className="mt-1 text-xl font-extrabold text-neutral-900 dark:text-white">
              Download Product Catalogs &amp; Brochures (PDF)
            </h2>
          </div>
          <a
            href="/documents/axa-master-catalog.pdf"
            download="AXA-Industries-Official-Master-Brochure.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-xs font-bold text-white shadow-lg transition hover:bg-blue-500"
          >
            <Download className="h-4 w-4" />
            <span>Download Master Company Brochure</span>
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORY_BROCHURES.map((b) => (
            <div
              key={b.url}
              className="flex flex-col justify-between space-y-3 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:border-blue-500/40 dark:border-white/10 dark:bg-white/5"
            >
              <div className="space-y-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-0.5 text-[10px] font-bold ${b.color}`}
                >
                  <FileText className="h-3 w-3" /> PDF CATALOG
                </span>
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white">{b.title}</h3>
                <p className="text-[11px] leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {b.desc}
                </p>
              </div>

              <a
                href={b.url}
                download={b.filename}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-neutral-200 bg-neutral-100 py-2.5 text-xs font-bold text-neutral-900 transition hover:bg-blue-600 hover:text-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-blue-600"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download PDF</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
