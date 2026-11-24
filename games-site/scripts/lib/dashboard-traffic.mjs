#!/usr/bin/env node
/**
 * 读 dashboard 的 `/api/traffic`，拿全站 30 天 GA4 流量。
 *
 * 为什么不直接调 GA4：服务账号私钥只在 Vercel 环境变量里，本地
 * `dashboard/.env.ga4` 的 `GA_CLIENT_EMAIL` 是空串（Vercel CLI 对敏感变量
 * 只写空值）。dashboard 里已经有现成的聚合逻辑，读它的 JSON 接口就不需要
 * 在本地保存任何 GA 凭证。
 *
 * 本机 DNS 会把 `*.vercel.app` 污染到错误 IP，所以先用 `dig @1.1.1.1`
 * 拿真 IP，再 `curl --resolve` 锁定这个 IP 请求。
 *
 * 看板开了 Vercel Deployment Protection（`all_except_custom_domains`）后，
 * `*.vercel.app` 别名会被 302 到 `/sso-api`，接口拿不到 JSON。若本机存在
 * automation bypass 密钥（Vercel 后台 Deployment Protection → Protection
 * Bypass for Automation），就带 `x-vercel-protection-bypass` 头直连。
 * 密钥只读环境变量或本机 600 文件，MUST NOT 入库。
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

export const DASHBOARD_HOST =
  process.env.DASHBOARD_HOST || 'dashboard-pied-six-31.vercel.app';

const ROOT = path.resolve(import.meta.dirname, '..', '..');

/** 绕过本机 DNS 污染，拿全部可用 IPv4（保持解析器返回顺序）。
 *  2026-11-24 修：原来只取**最后一个** IP，实测 Vercel 边缘经常只有其中一条能连，
 *  拿到死 IP 时整条取数链路报「不可判定」。多候选必须逐个试。 */
export function resolveIps(host) {
  const out = execFileSync('dig', ['@1.1.1.1', '+short', host], {
    encoding: 'utf8',
    timeout: 15_000,
  }).trim();
  const ips = out
    .split('\n')
    .map((s) => s.trim())
    .filter((s) => /^\d+\.\d+\.\d+\.\d+$/.test(s));
  if (ips.length === 0) {
    throw new Error(`DNS 解析失败：${host}（dig 返回 ${JSON.stringify(out)}）`);
  }
  return [...new Set(ips)];
}

/** 兼容旧调用方：给一个 IP（首个候选）。新代码请用 resolveIps + 逐个重试。 */
export function resolveIp(host) {
  return resolveIps(host)[0];
}

/**
 * automation bypass 密钥：环境变量优先，其次本机 600 文件。
 * 没有就返回 undefined（请求照常发，只是过不了 Deployment Protection）。
 */
export function bypassSecret() {
  const fromEnv =
    process.env.VERCEL_AUTOMATION_BYPASS_SECRET ||
    process.env.DASHBOARD_BYPASS_SECRET;
  if (fromEnv && fromEnv.trim()) return fromEnv.trim();

  const file = path.join(
    os.homedir(),
    '.config',
    'games-site',
    'dashboard-bypass-secret',
  );
  try {
    const val = fs.readFileSync(file, 'utf8').trim();
    return val || undefined;
  } catch {
    return undefined;
  }
}

export const BYPASS_SECRET_FILE = path.join(
  os.homedir(),
  '.config',
  'games-site',
  'dashboard-bypass-secret',
);

/** 返回 `{ sites: [{ site, totals, dailyTrend, topPages }], totals }`。 */
export function fetchTraffic(host = DASHBOARD_HOST) {
  const ips = resolveIps(host);
  const url = `https://${host}/api/traffic`;

  const secret = bypassSecret();

  let data;
  let ip = null;
  const failures = [];
  for (const candidate of ips) {
    const args = [
      '-sS',
      '--resolve',
      `${host}:443:${candidate}`,
      '--max-time',
      '180',
      ...(secret ? ['-H', `x-vercel-protection-bypass: ${secret}`] : []),
      url,
    ];

    let raw;
    try {
      raw = execFileSync('curl', args, {
        encoding: 'utf8',
        maxBuffer: 64 * 1024 * 1024,
      });
    } catch (err) {
      failures.push(`${candidate}: ${String(err.message || err).split('\n')[0]}`);
      continue;
    }

    if (/sso-api|Authentication Required|_next\/static\/.*vercel/i.test(raw) ||
        raw.trim().startsWith('<')) {
      throw new Error(
        `${url} 被 Vercel Deployment Protection 拦截（返回 HTML/SSO 跳转）。` +
          (secret
            ? 'bypass 密钥已带但仍被拦，检查密钥是否有效。'
            : `本机没有 bypass 密钥：在 Vercel 项目 dashboard → Settings → Deployment Protection → Protection Bypass for Automation 生成，写进 ${BYPASS_SECRET_FILE}（chmod 600）；或临时 PATCH ssoProtection=null。`) +
          ` 响应前 200 字符：${raw.slice(0, 200)}`,
      );
    }

    try {
      data = JSON.parse(raw);
    } catch {
      failures.push(`${candidate}: 返回的不是 JSON（前 120 字符：${raw.slice(0, 120)}）`);
      continue;
    }
    if (data.error) throw new Error(`dashboard 报错：${data.error}`);
    if (!Array.isArray(data.sites)) {
      failures.push(`${candidate}: 缺少 sites 数组`);
      continue;
    }
    ip = candidate;
    break;
  }

  if (!data) {
    throw new Error(`请求 ${url} 失败（${ips.length} 个候选 IP 全不通）：${failures.join(' | ')}`);
  }

  return { ...data, host, ip, fetchedAt: new Date().toISOString() };
}

/**
 * 站点目录 → GA4 measurement ID（扫每站的 `lib/seo-config.ts`）。
 * traffic 接口只给 `site.gaId`，靠这张表落到目录名。
 */
export function gaIdByDir(root = ROOT) {
  const map = new Map();
  for (const dir of fs.readdirSync(root)) {
    const cfgPath = path.join(root, dir, 'lib', 'seo-config.ts');
    if (!dir.endsWith('wiki') || !fs.existsSync(cfgPath)) continue;
    const cfg = fs.readFileSync(cfgPath, 'utf8');
    const ga = (cfg.match(/googleAnalyticsId:\s*['"](G-[A-Z0-9]+)['"]/) || [])[1];
    if (ga) map.set(dir, ga);
  }
  return map;
}

/** 把 traffic 结果整理成 `Map<站点目录, {pv, change, users, sessions, name}>`。 */
export function trafficByDir(traffic, root = ROOT) {
  const byGa = new Map(traffic.sites.map((s) => [s.site.gaId, s]));
  const out = new Map();
  const unmatched = [];

  for (const [dir, ga] of gaIdByDir(root)) {
    const hit = byGa.get(ga);
    if (!hit) {
      unmatched.push({ dir, ga });
      continue;
    }
    out.set(dir, {
      name: hit.site.name,
      gaId: ga,
      createdAt: hit.site.createdAt ?? null,
      pv: hit.totals?.pageViews ?? 0,
      change: hit.totals?.pageViewsChange ?? null,
      users: hit.totals?.users ?? 0,
      sessions: hit.totals?.sessions ?? 0,
    });
  }

  return { byDir: out, unmatched };
}
