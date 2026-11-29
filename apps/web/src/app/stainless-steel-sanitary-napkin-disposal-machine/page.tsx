import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { InstitutionalLeadForm } from '@/components/products/lead-form';
import { TrackedContactLink } from '@/components/products/tracked-contact-link';

const canonical = 'https://axaindustries.com/stainless-steel-sanitary-napkin-disposal-machine';

export const metadata: Metadata = {
  title: 'Stainless Steel Sanitary Napkin Disposal Machine SND 100 | AXA Industries',
  description: 'AXA SND 100 stainless steel sanitary napkin disposal machine with SS 202/304 body options, push-button operation and up to 100 napkins per day capacity.',
  alternates: { canonical },
  keywords: [
    'stainless steel sanitary napkin disposal machine',
    'stainless steel sanitary napkin incinerator',
    'SND 100',
    'AXA SND 100',
    'sanitary napkin disposal machine 100 capacity',
    'push button sanitary napkin incinerator',
    'SS 202 sanitary napkin disposal machine',
    'SS 304 sanitary napkin incinerator'
  ],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  authors: [{ name: 'AXA Industries' }],
  category: 'Institutional Hygiene Equipment',
  openGraph: {
    type: 'website',
    url: canonical,
    title: 'AXA SND 100 Stainless Steel Sanitary Napkin Disposal Machine',
    description: 'Durable stainless steel menstrual-waste incinerator with push-button operation and separate ash collection tray.',
    images: [{ url: 'https://axaindustries.com/images/snd-100/stainless-snd-100-hero.png', alt: 'AXA SND 100 stainless steel sanitary napkin disposal machine' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AXA SND 100 Stainless Steel Sanitary Napkin Disposal Machine',
    description: 'SS 202/304 body, push-button operation and up to 100 napkins per day capacity.',
    images: ['https://axaindustries.com/images/snd-100/stainless-snd-100-hero.png']
  }
};

const gallery = [
  ['/images/snd-100/stainless-snd-100-hero.png', 'AXA SND 100 stainless steel sanitary napkin disposal machine product view'],
  ['/images/snd-100/snd-100-front.png', 'AXA SND 100 sanitary napkin incinerator front view'],
  ['/images/snd-100/snd-100-installed.png', 'AXA SND 100 sanitary napkin disposal machine installed view'],
  ['/images/snd-100/snd-100-side.png', 'AXA SND 100 stainless steel disposal machine side view'],
  ['/images/snd-100/snd-100-angle.png', 'AXA SND 100 sanitary napkin incinerator angle view']
] as const;

const keyFeatures = [
  'Durable stainless steel construction',
  'Available in SS 202 / SS 304 grade options, as applicable',
  'Capacity of up to 100 sanitary napkins per day',
  'Easy push-button operation',
  'Built-in heating element',
  'Separate ash collection tray',
  'Easy-access disposal chamber with locking arrangement',
  'MCB On/Off switch',
  'Compact, space-saving design',
  'Easy cleaning and maintenance'
];

const operationSteps = [
  'Switch ON the machine using the MCB.',
  'Open the disposal chamber door.',
  'Place the used sanitary napkin inside.',
  'Close the door properly.',
  'Press the push button to start the operation.',
  'Allow the disposal cycle to complete.',
  'Clean the ash tray periodically.'
];

const specifications = [
  ['Brand', 'AXA INDUSTRIES'],
  ['Model', 'SND 100'],
  ['Product type', 'Sanitary napkin disposal machine / incinerator'],
  ['Daily capacity', 'Up to 100 sanitary napkins'],
  ['Body material', 'Stainless steel'],
  ['Steel grade', 'SS 202 / SS 304, as selected'],
  ['Operation', 'Push-button operated'],
  ['Heating', 'Built-in heating element'],
  ['Ash collection', 'Separate ash collection tray'],
  ['Controls', 'MCB On/Off switch'],
  ['Disposal chamber', 'Easy-access door with locking arrangement'],
  ['Design', 'Compact and space-saving']
] as const;

const faqs = [
  ['What is the capacity of the AXA SND 100 disposal machine?', 'The AXA SND 100 is specified for a daily capacity of up to 100 sanitary napkins.'],
  ['Is the AXA SND 100 made of stainless steel?', 'Yes. It has a stainless steel body and is available in SS 202 or SS 304 grade options, subject to the selected configuration.'],
  ['How does the push-button model operate?', 'Switch on the MCB, open the disposal chamber, place the used napkin inside, close the door, press the push button and allow the cycle to complete.'],
  ['What should not be put inside the disposal machine?', 'Plastic and aluminium foil should not be placed inside the machine.'],
  ['Where can this machine be installed?', 'It is suitable for schools, colleges, universities, girls’ hostels, PG accommodation, hospitals, clinics, offices, malls, government institutions and public washrooms.']
] as const;

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Product',
      '@id': `${canonical}#product`,
      name: 'AXA Stainless Steel Sanitary Napkin Disposal Machine SND 100',
      brand: { '@type': 'Brand', name: 'AXA INDUSTRIES' },
      category: 'Sanitary Napkin Disposal Machine',
      model: 'SND 100',
      sku: 'AXA-SND-100',
      manufacturer: { '@type': 'Organization', name: 'AXA Industries', url: 'https://axaindustries.com/' },
      additionalProperty: [
        { '@type': 'PropertyValue', name: 'Daily capacity', value: 'Up to 100 sanitary napkins' },
        { '@type': 'PropertyValue', name: 'Body material', value: 'Stainless steel' },
        { '@type': 'PropertyValue', name: 'Steel grade', value: 'SS 202 / SS 304, as selected' },
        { '@type': 'PropertyValue', name: 'Operation', value: 'Push-button operated' },
        { '@type': 'PropertyValue', name: 'Ash collection', value: 'Separate ash tray' }
      ],
      description: 'Push-button stainless steel sanitary napkin disposal machine with up to 100 napkins per day capacity, built-in heating element and separate ash tray.',
      image: gallery.map(([src]) => `https://axaindustries.com${src}`),
      url: canonical
    },
    {
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: 'Stainless Steel Sanitary Napkin Disposal Machine SND 100',
      description: 'AXA SND 100 stainless steel sanitary napkin disposal machine for institutional menstrual-waste management.',
      inLanguage: 'en-IN',
      isPartOf: { '@id': 'https://axaindustries.com/#website' },
      about: { '@id': `${canonical}#product` }
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://axaindustries.com/' },
        { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://axaindustries.com/products' },
        { '@type': 'ListItem', position: 3, name: 'Stainless Steel SND 100', item: canonical }
      ]
    },
    {
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: faqs.map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer }
      }))
    }
  ]
};

export function StainlessSteelSanitaryNapkinDisposalContent() {
  return (
    <div className="min-h-screen bg-white text-neutral-950 dark:bg-[#0A0A0C] dark:text-white">
      <Navbar />
      <main className="pb-20 pt-24 sm:pt-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-neutral-500">
            <Link href="/" className="hover:text-rose-600">Home</Link><span>/</span>
            <Link href="/products" className="hover:text-rose-600">Products</Link><span>/</span>
            <span aria-current="page" className="text-neutral-700 dark:text-neutral-300">SND 100</span>
          </nav>

          <section className="grid items-center gap-10 lg:grid-cols-2">
            <div className="space-y-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-rose-600 dark:text-rose-400">Stainless Steel · Model SND 100</p>
              <h1 className="text-3xl font-black leading-tight tracking-tight sm:text-5xl">Stainless Steel Sanitary Napkin Disposal Machine</h1>
              <p className="max-w-2xl text-base leading-7 text-neutral-600 dark:text-neutral-300 sm:text-lg">
                AXA Industries presents the SND 100, a convenient and hygienic push-button disposal machine for institutions and commercial facilities.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Up to 100 napkins/day', 'SS 202 / SS 304', 'Push-button operation', 'Separate ash tray'].map((label) => (
                  <span key={label} className="rounded-full border border-rose-500/20 bg-rose-500/5 px-3 py-1.5 text-xs font-bold text-rose-700 dark:text-rose-300">{label}</span>
                ))}
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/products/stainless-steel-snd-100-sanitary-napkin-disposal-machine" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-rose-600 px-5 py-3 text-sm font-bold text-rose-700 hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-white/5">
                  View Product Page
                </Link>
                <Link href="#enquiry" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-3 text-sm font-bold text-white hover:bg-rose-500">
                  Request SND 100 Quote <ArrowRight className="h-4 w-4" />
                </Link>
                <TrackedContactLink href="https://wa.me/918595156873?text=Hi%20AXA%20Industries%2C%20I%20need%20a%20quotation%20for%20the%20SND%20100%20stainless%20steel%20sanitary%20napkin%20disposal%20machine." kind="whatsapp" placement="snd100-hero" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-700 px-5 py-3 text-sm font-bold text-emerald-800 dark:border-emerald-400 dark:text-emerald-300">
                  <MessageCircle className="h-4 w-4" /> WhatsApp Our Team
                </TrackedContactLink>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {gallery.map(([src, alt], index) => (
                <div key={src} className={index === 0 ? 'col-span-2 aspect-square overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 p-3 sm:col-span-2 dark:border-white/10 dark:bg-white/[0.03]' : 'aspect-square overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 p-2 dark:border-white/10 dark:bg-white/[0.03]'}>
                  <Image src={src} alt={alt} width={800} height={800} priority={index === 0} sizes={index === 0 ? '(max-width: 1024px) 100vw, 50vw' : '(max-width: 640px) 50vw, 25vw'} className="h-full w-full object-contain" />
                </div>
              ))}
            </div>
          </section>

          <section className="mt-14 grid gap-6 lg:grid-cols-3">
            <article className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 dark:border-white/10 dark:bg-white/[0.03]">
              <h2 className="text-xl font-extrabold">Key features</h2>
              <ul className="mt-4 space-y-3">
                {keyFeatures.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm leading-6 text-neutral-700 dark:text-neutral-300"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />{feature}</li>
                ))}
              </ul>
            </article>
            <article className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 dark:border-white/10 dark:bg-white/[0.03]">
              <h2 className="text-xl font-extrabold">How to operate</h2>
              <ol className="mt-4 space-y-3">
                {operationSteps.map((step, index) => (
                  <li key={step} className="flex gap-3 text-sm leading-6 text-neutral-700 dark:text-neutral-300"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-rose-600 text-xs font-bold text-white">{index + 1}</span>{step}</li>
                ))}
              </ol>
            </article>
            <article className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 dark:border-white/10 dark:bg-white/[0.03]">
              <h2 className="text-xl font-extrabold">Safety & maintenance</h2>
              <ul className="mt-4 space-y-3">
                {['Ensure proper electrical earthing during installation.', 'Do not place plastic or aluminium foil inside.', 'Clean the ash tray regularly.', 'Follow the operating instructions supplied with the machine.', 'Use only for the intended sanitary-napkin disposal application.'].map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-neutral-700 dark:text-neutral-300"><ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-rose-600" />{item}</li>
                ))}
              </ul>
            </article>
          </section>

          <section className="mt-14 grid gap-8 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-rose-600">Technical details</p>
              <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">AXA SND 100 specifications</h2>
              <dl className="mt-5 overflow-hidden rounded-2xl border border-neutral-200 dark:border-white/10">
                {specifications.map(([key, value]) => (
                  <div key={key} className="grid grid-cols-[minmax(120px,0.8fr)_1.2fr] gap-4 border-b border-neutral-200 px-4 py-3 text-sm last:border-b-0 dark:border-white/10"><dt className="font-semibold text-neutral-500">{key}</dt><dd className="font-semibold text-neutral-900 dark:text-neutral-100">{value}</dd></div>
                ))}
              </dl>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-rose-600">Institutional use</p>
              <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">Applications</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {['Schools and colleges', 'Universities and educational institutions', 'Girls’ hostels and PG accommodation', 'Hospitals and clinics', 'Corporate offices', 'Shopping malls', 'Government institutions', 'Public washrooms'].map((application) => (
                  <div key={application} className="rounded-2xl border border-neutral-200 p-4 text-sm font-semibold dark:border-white/10">{application}</div>
                ))}
              </div>
            </div>
          </section>

          <section id="enquiry" className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-3xl bg-rose-50 p-6 dark:bg-rose-950/20 sm:p-8">
              <h2 className="text-2xl font-extrabold">Request an SND 100 quotation</h2>
              <p className="mt-3 leading-7 text-neutral-600 dark:text-neutral-300">Share your institution, city, quantity and delivery location. AXA Industries can confirm the selected steel grade, current price, taxes, availability and delivery terms.</p>
              <div className="mt-6 space-y-3 text-sm font-semibold">
                <TrackedContactLink href="tel:+918595156873" kind="call" placement="snd100-enquiry" className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-4 dark:border-white/10 dark:bg-white/5"><Phone className="h-4 w-4 text-rose-600" /> +91 85951 56873</TrackedContactLink>
                <TrackedContactLink href="tel:+918076496709" kind="call" placement="snd100-enquiry" className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-4 dark:border-white/10 dark:bg-white/5"><Phone className="h-4 w-4 text-rose-600" /> +91 80764 96709</TrackedContactLink>
              </div>
            </div>
            <div className="rounded-3xl border border-neutral-200 p-6 dark:border-white/10 sm:p-8"><InstitutionalLeadForm /></div>
          </section>

          <section className="mt-14">
            <h2 className="text-2xl font-extrabold">Frequently asked questions</h2>
            <div className="mt-5 divide-y divide-neutral-200 rounded-2xl border border-neutral-200 dark:divide-white/10 dark:border-white/10">
              {faqs.map(([question, answer]) => (
                <details key={question} className="group p-5"><summary className="cursor-pointer list-none pr-5 font-bold marker:hidden">{question}</summary><p className="mt-3 leading-7 text-neutral-600 dark:text-neutral-300">{answer}</p></details>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    </div>
  );
}

export default function StainlessSteelSanitaryNapkinDisposalPage() {
  return <StainlessSteelSanitaryNapkinDisposalContent />;
}
