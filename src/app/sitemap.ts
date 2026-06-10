import { MetadataRoute } from 'next';

const baseUrl = 'https://peregrineio.com';

const routes: MetadataRoute.Sitemap = [
  { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
  { path: '/services', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/case-studies', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/about', priority: 0.6, changeFrequency: 'monthly' as const },
  { path: '/contact', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/guarantee', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/resources', priority: 0.7, changeFrequency: 'weekly' as const },
  { path: '/privacy', priority: 0.5, changeFrequency: 'yearly' as const },
  { path: '/terms', priority: 0.5, changeFrequency: 'yearly' as const },
  { path: '/accessibility', priority: 0.5, changeFrequency: 'yearly' as const },
].map((r) => ({
  url: `${baseUrl}${r.path}`,
  lastModified: new Date(),
  changeFrequency: r.changeFrequency,
  priority: r.priority,
}));

export default function sitemap(): MetadataRoute.Sitemap {
  return routes;
}
