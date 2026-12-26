import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SanitaryVendingB2BPage } from '@/components/products/sanitary-vending-b2b-page';
import { SanitaryDisposalB2BPage } from '@/components/products/sanitary-disposal-b2b-page';
import { ClothBagVendingB2BPage } from '@/components/products/cloth-bag-vending-b2b-page';
import { FeedbackMachineB2BPage } from '@/components/products/feedback-machine-b2b-page';
import { SolidWasteIncineratorB2BPage } from '@/components/products/solid-waste-incinerator-b2b-page';
import type { Product } from '@axa/types';
import { AdminProductPage } from '@/components/products/admin-product-page';
import { CatalogProductDetailPage } from '@/components/products/catalog-product-detail-page';
import { getApiBaseUrl } from '@/lib/api-url';
import { StainlessSteelSanitaryNapkinDisposalContent } from '@/app/stainless-steel-sanitary-napkin-disposal-machine/page';
import {
  NEW_PRODUCTS,
  NEW_PRODUCTS_BY_SLUG,
  buildCloudinaryProductUrl
} from '@/lib/new-products-data';

function SolidWaste45KwProductPage() {
  return <SolidWasteIncineratorB2BPage initialVariant="SWI4.5KW" />;
}

function ManualSanitaryVendingProductPage() {
  return <SanitaryVendingB2BPage initialPricingCategory="manual" />;
}

function StainlessSteelSnd100ProductPage() {
  return <StainlessSteelSanitaryNapkinDisposalContent />;
}

const products = {
  'stainless-steel-sanitary-napkin-disposal-machine': {
    title: 'Stainless Steel SND 100 Sanitary Napkin Disposal Machine | AXA Industries',
    name: 'AXA Stainless Steel SND 100 Sanitary Napkin Disposal Machine',
    description:
      'AXA SND 100 stainless steel sanitary napkin disposal machine with SS 202 / SS 304 body options, push-button operation and up to 100 napkins per day capacity.',
    image: '/images/snd-100/stainless-snd-100-hero.png',
    page: StainlessSteelSnd100ProductPage,
    canonicalSlug: 'stainless-steel-snd-100-sanitary-napkin-disposal-machine'
  },
  'stainless-steel-snd-100-sanitary-napkin-disposal-machine': {
    title: 'Stainless Steel SND 100 Sanitary Napkin Disposal Machine | AXA Industries',
    name: 'AXA Stainless Steel SND 100 Sanitary Napkin Disposal Machine',
    description:
      'AXA SND 100 stainless steel sanitary napkin disposal machine with SS 202 / SS 304 body options, push-button operation and up to 100 napkins per day capacity.',
    image: '/images/snd-100/stainless-snd-100-hero.png',
    page: StainlessSteelSnd100ProductPage
  },
  'axa-autovend-50-sanitary-napkin-vending-machine': {
    title: 'AXA AutoVend 50 Sanitary Napkin Vending Machine | AXA Industries',
    name: 'AXA AutoVend 50 Sanitary Napkin Vending Machine',
    description:
      'AXA AutoVend 50 is a coin- and UPI QR-operated sanitary napkin vending machine with 50-pad capacity for institutional settings.',
    image:
      'https://res.cloudinary.com/j0f3i5re/image/upload/f_auto,q_auto/v1786306986/Autoomatic_vending_machine_outer_t8odma.jpg',
    page: SanitaryVendingB2BPage
  },
  'axa-ecoburn-100-sanitary-napkin-disposal-machine': {
    title: 'AXA Sanitary Napkin Disposal Machine | AXA Industries',
    name: 'AXA EcoBurn 100 Sanitary Napkin Disposal Machine',
    description:
      'Explore AXA SND series sanitary napkin and mask incinerators, available in SND 100 to SND 600 variants with LCD temperature display and automatic cutoff.',
    image:
      'https://res.cloudinary.com/j0f3i5re/image/upload/f_auto,q_auto/v1786458267/mainsnd_mle9pt.jpg',
    page: SanitaryDisposalB2BPage
  },
  'axa-sense-10-1-touch-feedback-machine-kiosk': {
    title: 'AXA Swachh Toilet Feedback Machine | AXA Industries',
    name: 'AXA Sense 10.1 Touch Feedback Machine Kiosk',
    description:
      'AXA Swachh Toilet Feedback Machine records Good, Average and Dirty washroom ratings with three feedback buttons and app-based live monitoring.',
    image:
      'https://res.cloudinary.com/j0f3i5re/image/upload/f_auto,q_auto/v1786303502/Studio_product_photography_creation_2K_202608100044_mcmwez.png',
    page: FeedbackMachineB2BPage
  },
  'axa-swi-3kw-solid-waste-incinerator': {
    title: 'AXA SWI 3kW Solid Waste Incinerator | AXA Industries',
    name: 'AXA Solid Waste Incinerator Machine (SWI 3kW / 5-8kg)',
    description:
      'AXA SWI 3kW solid waste incinerator for dry and medical waste, including PPE kits, masks, cotton and paper, with a stated 5–8 kg capacity.',
    image: 'https://axaindustries.com/images/solid-waste-incinerator-5-8kg.jpg',
    page: SolidWasteIncineratorB2BPage
  },
  'axa-thermal-destroyer-100-solid-waste-incinerator': {
    title: 'AXA SWI 4.5kW Solid Waste Incinerator | AXA Industries',
    name: 'AXA Solid Waste Incinerator Machine (SWI 4.5kW / 8-10kg)',
    description:
      'AXA SWI 4.5kW solid waste incinerator for dry and medical waste, including PPE kits, masks, cotton and paper, with a stated 8–10 kg capacity.',
    image: 'https://axaindustries.com/images/solid-waste-incinerator-8-10kg.jpg',
    page: SolidWaste45KwProductPage
  },
  'axa-cloth-bag-vending-machine-eco-dispenser': {
    title: 'AXA EcoVend Cloth Bag Vending Machine | AXA Industries',
    name: 'AXA EcoVend Cloth Bag Vending Machine Dispenser',
    description:
      'AXA EcoVend is an automatic cotton cloth bag vending dispenser with coin and UPI QR payment options and capacity for 100+ folded bags.',
    image:
      'https://res.cloudinary.com/j0f3i5re/image/upload/f_auto,q_auto/v1786305121/CLOTH_BAG_VENNDING_COOMBO_pwx7d4.png',
    page: ClothBagVendingB2BPage
  },
  'manual-sanitary-napkin-vending-machine': {
    title: 'AXA Manual Sanitary Napkin Vending Machine | AXA Industries',
    name: 'AXA Manual Sanitary Napkin Vending Machine',
    description:
      'AXA VND manual sanitary napkin vending machines are available in multiple capacities with a mechanical coin acceptor and no electricity requirement.',
    image: undefined,
    page: ManualSanitaryVendingProductPage
  }
} as const;

type ProductSlug = keyof typeof products;

export const dynamicParams = true;

export function generateStaticParams() {
  return [
    ...Object.keys(products).map((slug) => ({ slug })),
    ...NEW_PRODUCTS.map(({ slug }) => ({ slug }))
  ];
}

async function getPublishedProduct(slug: string): Promise<Product | null> {
  const apiUrl = getApiBaseUrl();
  const response = await fetch(
    `${apiUrl}/v1/products/published/slug/${encodeURIComponent(slug)}`,
    { cache: 'no-store' }
  );
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`Could not load product '${slug}' (HTTP ${response.status}).`);
  }
  const result: { data?: Product } = await response.json();
  if (!result.data) {
    throw new Error(`The product service returned no product for '${slug}'.`);
  }
  return result.data;
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const newProduct = NEW_PRODUCTS_BY_SLUG.get(slug);
  if (newProduct) {
    const canonical = `https://axaindustries.com/products/${newProduct.slug}`;
    const heroImage = newProduct.images.find((img) => !img.thumbnailOnly) ?? newProduct.images[0];
    const heroImageUrl = heroImage ? buildCloudinaryProductUrl(heroImage.url, 1200) : undefined;
    return {
      title: newProduct.seo.title,
      description: newProduct.seo.metaDescription,
      alternates: { canonical },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-image-preview': 'large',
          'max-snippet': -1
        }
      },
      openGraph: {
        title: newProduct.seo.title,
        description: newProduct.seo.metaDescription,
        url: canonical,
        type: 'website',
        siteName: 'AXA Industries',
        locale: 'en_IN',
        ...(heroImageUrl
          ? {
              images: [
                {
                  url: heroImageUrl,
                  width: 1200,
                  height: heroImage.height === 1600 && heroImage.width === 1200 ? 1600 : 1200,
                  alt: heroImage.alt
                }
              ]
            }
          : {})
      },
      twitter: {
        card: 'summary_large_image',
        title: newProduct.seo.title,
        description: newProduct.seo.metaDescription,
        ...(heroImageUrl ? { images: [heroImageUrl] } : {})
      }
    };
  }

  const product = products[slug as ProductSlug];

  const canonicalSlug = product && 'canonicalSlug' in product ? product.canonicalSlug : slug;
  const canonical = `https://axaindustries.com/products/${canonicalSlug}`;
  if (product) {
    return {
      title: product.title,
      description: product.description,
      alternates: { canonical },
      openGraph: {
        title: product.title,
        description: product.description,
        url: canonical,
        type: 'website'
      }
    };
  }

  const dynamicProduct = await getPublishedProduct(slug);
  if (!dynamicProduct) notFound();
  const title = dynamicProduct.metaTitle || `${dynamicProduct.name} | AXA Industries`;
  const description = dynamicProduct.metaDescription || dynamicProduct.shortDescription;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'website',
      ...(dynamicProduct.images[0]?.url ? { images: [dynamicProduct.images[0].url] } : {})
    },
    robots: { index: true, follow: true }
  };
}

export default async function ProductDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const newProduct = NEW_PRODUCTS_BY_SLUG.get(slug);
  if (newProduct) {
    const canonical = `https://axaindustries.com/products/${newProduct.slug}`;
    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Product',
          '@id': `${canonical}#product`,
          name: newProduct.name,
          description: newProduct.seo.metaDescription,
          image: newProduct.images.map((img) =>
            buildCloudinaryProductUrl(img.url, img.thumbnailOnly ? 600 : 1200)
          ),
          category: newProduct.category,
          brand: {
            '@type': 'Brand',
            name: newProduct.brand
          },
          additionalProperty: newProduct.specs.map((spec) => ({
            '@type': 'PropertyValue',
            name: spec.label,
            value: spec.value
          })),
          url: canonical
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonical}#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://axaindustries.com/' },
            { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://axaindustries.com/products' },
            {
              '@type': 'ListItem',
              position: 3,
              name: newProduct.category,
              item: `https://axaindustries.com/products#${newProduct.categorySlug}`
            },
            { '@type': 'ListItem', position: 4, name: newProduct.name, item: canonical }
          ]
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonical}#faq`,
          mainEntity: newProduct.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.a
            }
          }))
        }
      ]
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c')
          }}
        />
        <CatalogProductDetailPage product={newProduct} />
      </>
    );
  }

  const product = products[slug as ProductSlug];

  if (product) {
    const canonicalSlug = 'canonicalSlug' in product ? product.canonicalSlug : slug;
    const canonical = `https://axaindustries.com/products/${canonicalSlug}`;
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      '@id': `${canonical}#product`,
      name: product.name,
      description: product.description,
      ...(product.image ? { image: product.image } : {}),
      brand: { '@type': 'Brand', name: 'AXA Industries' },
      url: canonical
    };

    const ProductPage = product.page;
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c')
          }}
        />
        <ProductPage />
      </>
    );
  }

  const dynamicProduct = await getPublishedProduct(slug);
  if (!dynamicProduct) notFound();
  const canonical = `https://axaindustries.com/products/${slug}`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${canonical}#product`,
    name: dynamicProduct.name,
    description: dynamicProduct.description,
    ...(dynamicProduct.images[0]?.url ? { image: dynamicProduct.images.map(({ url }) => url) } : {}),
    category: dynamicProduct.pageTemplate,
    brand: { '@type': 'Brand', name: 'AXA Industries' },
    url: canonical
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c')
        }}
      />
      <AdminProductPage product={dynamicProduct} />
    </>
  );
}
