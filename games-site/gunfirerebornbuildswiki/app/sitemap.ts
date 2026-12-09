import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/seo-config';

const ROUTES: { path: string; priority: number }[] = [
  { path: '', priority: 1.0 },
  { path: '/builds', priority: 0.9 },
  { path: '/build-planner', priority: 0.9 },
  { path: '/lunar-melody-dlc', priority: 0.8 },
  { path: '/tier-list', priority: 0.8 },
  { path: '/beginner-builds', priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${SITE_CONFIG.url}${route.path}`,
    lastModified: new Date('2026-12-09T00:00:00Z'),
    changeFrequency: 'weekly',
    priority: route.priority,
  }));
}
