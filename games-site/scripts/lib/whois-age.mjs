/**
 * Domain age for the competition gate (2026-11-17).
 *
 * Why it exists: the 2026-11-17 competitor report found every dedicated site
 * for Sandustry and Breathedge 2 was registered within ±6 days of release.
 * Treating those as "3 competitors" made the gate reject every new game, so
 * the gate now separates old sites (authority) from new sites (peers).
 *
 * The lookup is cached: competition does not change daily, and a full scan
 * probes many domains.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const CACHE_TTL_DAYS = 30;

/** Parse a registration date out of raw whois text. Exported for testing. */
export function parseCreationDate(raw) {
  const text = String(raw ?? '');
  const patterns = [
    /^\s*Creation Date:\s*(\d{4}-\d{2}-\d{2}T[\d:.]+Z?)/im,
    /^\s*Creation Date:\s*(\d{4}-\d{2}-\d{2})/im,
    /^\s*created:\s*(\d{4}-\d{2}-\d{2})/im,
    /^\s*Domain Registration Date:\s*(\d{4}-\d{2}-\d{2})/im,
    /^\s*Registered on:\s*(\d{4}-\d{2}-\d{2})/im,
  ];
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (!match) continue;
    const ts = Date.parse(match[1]);
    if (!Number.isNaN(ts)) return new Date(ts).toISOString();
  }
  return null;
}

/** Whole days since registration, or null when whois is unusable. */
export function ageDaysFrom(createdIso, now = Date.now()) {
  if (!createdIso) return null;
  const ts = Date.parse(createdIso);
  if (Number.isNaN(ts)) return null;
  return Math.max(0, Math.floor((now - ts) / 86_400_000));
}

export function domainAgeDays(domain, { cacheFile, timeoutMs = 12_000, now = Date.now() } = {}) {
  const cache = cacheFile && fs.existsSync(cacheFile)
    ? JSON.parse(fs.readFileSync(cacheFile, 'utf8'))
    : {};
  const hit = cache[domain];
  if (hit && Date.now() - Date.parse(hit.checkedAt) < CACHE_TTL_DAYS * 86_400_000) {
    return hit.createdAt ? ageDaysFrom(hit.createdAt, now) : null;
  }

  let raw = '';
  try {
    raw = execFileSync('whois', [domain], { encoding: 'utf8', timeout: timeoutMs, stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return null; // whois missing/blocked: unknown, never "brand new"
  }

  const createdAt = parseCreationDate(raw);
  if (cacheFile) {
    cache[domain] = { createdAt, checkedAt: new Date().toISOString() };
    fs.mkdirSync(path.dirname(cacheFile), { recursive: true });
    fs.writeFileSync(cacheFile, `${JSON.stringify(cache, null, 2)}\n`);
  }
  return ageDaysFrom(createdAt, now);
}
