import type { MetadataRoute } from 'next';
import { NEW_PRODUCTS } from '@/lib/new-products-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const corePages = [
    '',
    '/products',
    '/sanitary-napkin-vending-machine',
    '/sanitary-napkin-vending-machine-price',
    '/sanitary-napkin-incinerator',
    '/sanitary-napkin-incinerator-price',
    '/stainless-steel-sanitary-napkin-disposal-machine',
    '/sanitary-waste-disposal-machine',
    '/menstrual-waste-management',
    '/sanitary-napkin-vending-machine-delhi-ncr',
    '/about',
    '/contact'
  ];
  const productPages = [
    '/products/stainless-steel-sanitary-napkin-disposal-machine',
    '/products/stainless-steel-snd-100-sanitary-napkin-disposal-machine',
    '/products/axa-autovend-50-sanitary-napkin-vending-machine',
    '/products/axa-ecoburn-100-sanitary-napkin-disposal-machine',
    '/products/axa-sense-10-1-touch-feedback-machine-kiosk',
    '/products/axa-swi-3kw-solid-waste-incinerator',
    '/products/axa-thermal-destroyer-100-solid-waste-incinerator',
    '/products/axa-cloth-bag-vending-machine-eco-dispenser',
    '/products/manual-sanitary-napkin-vending-machine',
    ...NEW_PRODUCTS.map((p) => `/products/${p.slug}`)
  ];

  return [
    ...corePages.map((path) => ({
      url: `https://axaindustries.com${path}`,
      lastModified: now,
      changeFrequency: path === '' || path === '/products' ? ('daily' as const) : ('weekly' as const),
      priority: path === '' ? 1 : path === '/stainless-steel-sanitary-napkin-disposal-machine' ? 0.95 : 0.8
    })),
    ...productPages.map((path) => ({
      url: `https://axaindustries.com${path}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.85
    }))
  ];
}
