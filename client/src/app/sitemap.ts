import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dance-academy-33fed.web.app';
  const now = new Date();
  const routes = [
    '',
    '/classes/kuchipudi',
    '/branches/chintalapudi',
    '/branches/jangareddygudem',
    '/branches/koyyalagudem',
  ];
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.8,
  }));
}
