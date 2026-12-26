import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Droplets, Layers, PackageCheck } from 'lucide-react';
import { NEW_PRODUCTS, buildCloudinaryProductUrl } from '@/lib/new-products-data';

const featuredSlugs = [
  'axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine',
  'voltas-60-120-fss-120-litre-water-cooler',
  'axa-sanitary-napkin-vending-machine-100-pads'
] as const;

export function CommercialExpansionSection() {
  const featured = featuredSlugs
    .map((slug) => NEW_PRODUCTS.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section
      aria-labelledby="commercial-expansion-heading"
      className="border-t border-stone-200 bg-stone-50/70 py-16 transition-colors duration-300 dark:border-white/10 dark:bg-white/[0.02] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-600/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cyan-800 dark:text-cyan-300">
              <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
              Expanded Institutional Range
            </span>
            <h2
              id="commercial-expansion-heading"
              className="text-3xl font-extrabold tracking-tight text-neutral-950 dark:text-white sm:text-4xl"
            >
              Commercial Water Coolers &amp; Vending Machines
            </h2>
            <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-300 sm:text-base">
              Alongside institutional hygiene equipment, AXA Industries supplies Voltas commercial water coolers (80 L to 150 L), sanitary napkin vending and incinerator combo machines, and automated vending machines with pan-India delivery and installation support.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/products#commercial-water-coolers"
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-bold text-neutral-900 shadow-sm transition hover:border-cyan-600/50 dark:border-white/15 dark:bg-white/5 dark:text-white"
            >
              Voltas Water Coolers
            </Link>
            <Link
              href="/products/axa-2-in-1-sanitary-napkin-vending-incinerator-combo-machine"
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-bold text-neutral-900 shadow-sm transition hover:border-rose-500/50 dark:border-white/15 dark:bg-white/5 dark:text-white"
            >
              Combo Machine
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-blue-500"
            >
              All Products
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featured.map((product) => {
            const heroImg = product.images[0];
            return (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl dark:border-white/10 dark:bg-[#121216]"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-stone-200/80 bg-gradient-to-b from-stone-100/90 via-stone-50 to-white p-4 dark:border-white/10 dark:from-white/[0.06] dark:to-white/[0.02]">
                  {heroImg && (
                    <Image
                      src={buildCloudinaryProductUrl(heroImg.url, 600)}
                      alt={heroImg.alt}
                      width={600}
                      height={600}
                      unoptimized
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="mt-4 flex flex-1 flex-col gap-2">
                  <span className="inline-flex w-fit items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                    {product.categorySlug === 'commercial-water-coolers' ? (
                      <Droplets className="h-3 w-3" aria-hidden="true" />
                    ) : product.categorySlug === 'combo-machines' ? (
                      <Layers className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <PackageCheck className="h-3 w-3" aria-hidden="true" />
                    )}
                    {product.category}
                  </span>
                  <h3 className="text-base font-bold leading-snug text-neutral-950 transition group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-300">
                    {product.cardTitle}
                  </h3>
                  <p className="flex-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {product.cardSummary}
                  </p>
                  <div className="mt-2 flex items-center justify-between border-t border-stone-200 pt-3 dark:border-white/10">
                    <span className="text-xs font-bold text-neutral-900 dark:text-white">
                      Request Quote
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 dark:text-blue-300">
                      {product.cardCta}
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
