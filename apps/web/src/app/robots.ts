import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/dashboard/', '/login', '/forgot-password', '/reset-password', '/unauthorized']
      }
    ],
    sitemap: 'https://axaindustries.com/sitemap.xml',
    host: 'https://axaindustries.com'
  };
}
