/**
 * Dynamic sitemap generation (Next.js App Router).
 *
 * lastmod 口径（2026-12-08 改）：guide 用 frontmatter 的 `updated`（缺省 `date`），
 * 不再用构建时间——否则每次部署所有 URL 的 lastmod 都会变成同一时刻，Google 会忽略它。
 * 静态页不输出 lastmod（内容不随每次构建变化）。
 */

import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/seo-config';
import fs from 'fs';
import path from 'path';

/* ─── Static routes (known at build time) ────────────────────── */

interface StaticRoute {
  path: string;
  priority: number;
}

const STATIC_ROUTES: StaticRoute[] = [
  { path: '', priority: 1.0 }, // Homepage
  { path: '/guides', priority: 0.8 },
  { path: '/build-planner', priority: 0.8 },
  { path: '/faq', priority: 0.8 },
  { path: '/tier-list', priority: 0.8 },
  { path: '/about', priority: 0.5 },
  { path: '/privacy', priority: 0.3 },
  { path: '/terms', priority: 0.3 },
  { path: '/contact', priority: 0.3 },
];

/* ─── Dynamic guide routes ───────────────────────────────────── */

/** 读 guide 的内容日期：frontmatter `updated` → `date` → 文件 mtime。 */
function getGuideEntries(): { slug: string; lastModified: Date }[] {
  const guidesDir = path.join(process.cwd(), 'content', 'guides');
  try {
    return fs
      .readdirSync(guidesDir)
      .filter((f) => f.endsWith('.md'))
      .map((f) => {
        const slug = f.replace(/\.md$/, '');
        const file = path.join(guidesDir, f);
        let lastModified = new Date();
        try {
          const raw = fs.readFileSync(file, 'utf8');
          const m =
            raw.match(/^updated:\s*['"]?([0-9]{4}-[0-9]{2}-[0-9]{2})/m) ||
            raw.match(/^date:\s*['"]?([0-9]{4}-[0-9]{2}-[0-9]{2})/m);
          if (m) lastModified = new Date(`${m[1]}T00:00:00Z`);
          else lastModified = fs.statSync(file).mtime;
        } catch {
          /* keep build-time fallback */
        }
        return { slug, lastModified };
      });
  } catch {
    return [];
  }
}

/* ─── Sitemap entry factory ──────────────────────────────────── */

function entry(
  pathname: string,
  priority: number,
  lastModified?: Date,
): MetadataRoute.Sitemap[0] {
  const base = {
    url: `${SITE_CONFIG.url}${pathname}`,
    changeFrequency: 'weekly' as const,
    priority,
  };
  return lastModified ? { ...base, lastModified } : base;
}

/* ─── Default export (required by Next.js) ───────────────────── */

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = STATIC_ROUTES.map((r) => entry(r.path, r.priority));
  const guideEntries = getGuideEntries().map((g) =>
    entry(`/guides/${g.slug}`, 0.6, g.lastModified),
  );
  return [...staticEntries, ...guideEntries];
}
