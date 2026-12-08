#!/usr/bin/env node
/**
 * 一次性迁移：把各站 app/sitemap.ts 的 lastmod 从「构建时间」改成「内容日期」。
 *
 * 背景（2026-12-08）：原实现 `lastModified: new Date()`，每次部署所有 URL 的
 * lastmod 都变成同一时间，Google 会因此不再信任 lastmod。改成读 guide 的
 * frontmatter `updated`（缺省回退 `date`），静态页不再输出 lastmod。
 *
 * 保留每个站自己的 STATIC_ROUTES（个别站没有 /tier-list 或多 /build-planner）。
 *
 * 用法：node others/migrate-sitemap-lastmod-2026-12-08.mjs [--apply]
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const APPLY = process.argv.includes('--apply');

const HEADER = `/**
 * Dynamic sitemap generation (Next.js App Router).
 *
 * lastmod 口径（2026-12-08 改）：guide 用 frontmatter 的 \`updated\`（缺省 \`date\`），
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
`;

const TAIL = `
/* ─── Dynamic guide routes ───────────────────────────────────── */

/** 读 guide 的内容日期：frontmatter \`updated\` → \`date\` → 文件 mtime。 */
function getGuideEntries(): { slug: string; lastModified: Date }[] {
  const guidesDir = path.join(process.cwd(), 'content', 'guides');
  try {
    return fs
      .readdirSync(guidesDir)
      .filter((f) => f.endsWith('.md'))
      .map((f) => {
        const slug = f.replace(/\\.md$/, '');
        const file = path.join(guidesDir, f);
        let lastModified = new Date();
        try {
          const raw = fs.readFileSync(file, 'utf8');
          const m =
            raw.match(/^updated:\\s*['\"]?([0-9]{4}-[0-9]{2}-[0-9]{2})/m) ||
            raw.match(/^date:\\s*['\"]?([0-9]{4}-[0-9]{2}-[0-9]{2})/m);
          if (m) lastModified = new Date(\`\${m[1]}T00:00:00Z\`);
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
    url: \`\${SITE_CONFIG.url}\${pathname}\`,
    changeFrequency: 'weekly' as const,
    priority,
  };
  return lastModified ? { ...base, lastModified } : base;
}

/* ─── Default export (required by Next.js) ───────────────────── */

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = STATIC_ROUTES.map((r) => entry(r.path, r.priority));
  const guideEntries = getGuideEntries().map((g) =>
    entry(\`/guides/\${g.slug}\`, 0.6, g.lastModified),
  );
  return [...staticEntries, ...guideEntries];
}
`;

function migrate(file) {
  const src = fs.readFileSync(file, 'utf8');
  const m = src.match(/const STATIC_ROUTES: StaticRoute\[\] = \[[\s\S]*?\];/);
  if (!m) return { ok: false, reason: 'STATIC_ROUTES not found' };
  const out = `${HEADER}\n${m[0]}\n${TAIL}`;
  if (out === src) return { ok: true, changed: false };
  if (APPLY) fs.writeFileSync(file, out);
  return { ok: true, changed: true };
}

const files = [path.join(ROOT, 'templates/wiki-base/app/sitemap.ts')];
for (const d of fs.readdirSync(ROOT)) {
  const f = path.join(ROOT, d, 'app', 'sitemap.ts');
  if (d.endsWith('wiki') && fs.existsSync(f)) files.push(f);
}

let changed = 0;
for (const f of files) {
  const r = migrate(f);
  if (!r.ok) console.log('SKIP', path.relative(ROOT, f), r.reason);
  else if (r.changed) changed++;
}
console.log(`${APPLY ? 'APPLIED' : 'DRY-RUN'}: ${changed}/${files.length} files ${APPLY ? 'rewritten' : 'would change'}`);
