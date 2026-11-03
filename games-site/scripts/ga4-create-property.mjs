#!/usr/bin/env node
/**
 * 调 dashboard 的 `/api/ga4/property` 建 GA4 属性 + web data stream，
 * 拿回 `propertyId` 与 `measurementId`（`G-XXXXXXXXXX`）。
 *
 * 为什么绕一圈调 dashboard：GA 的私钥只存在 Vercel 环境变量里（Sensitive，
 * `vercel env pull` 拉不出来）。与其再导一份 JSON key 到本机多养一个凭证，
 * 不如让 dashboard 用已有凭证开接口，本地只带一个共享令牌。
 * 令牌：`DASHBOARD_TOKEN` 环境变量，或 `~/.config/games-site/dashboard-token`（600）。
 *
 * 用法：
 *   node scripts/ga4-create-property.mjs --list
 *   node scripts/ga4-create-property.mjs --name "Foo Wiki" --siteurl foowiki.vercel.app
 *   node scripts/ga4-create-property.mjs --delete 123456789     # 建坏了回滚
 *
 * 建完把结果写到 `.agent/new-site-ga4.json`，供 new-site / 台账流程取用。
 *
 * 本机 DNS 会把 `*.vercel.app` 污染到错误 IP，所以先 `dig @1.1.1.1` 拿真 IP
 * 再 `curl --resolve` 锁死（与 scripts/lib/dashboard-traffic.mjs 一致）。
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { DASHBOARD_HOST, resolveIp } from './lib/dashboard-traffic.mjs';

const REPO = path.resolve(import.meta.dirname, '..');
const OUT = path.join(REPO, '.agent', 'new-site-ga4.json');

function opt(flag, fallback) {
  const i = process.argv.indexOf(flag);
  return i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

function loadToken() {
  if (process.env.DASHBOARD_TOKEN) return process.env.DASHBOARD_TOKEN.trim();
  const file = path.join(process.env.HOME ?? '', '.config', 'games-site', 'dashboard-token');
  if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8').trim();
  throw new Error(
    [
      '缺少 dashboard 令牌。',
      '',
      '放到 ~/.config/games-site/dashboard-token（chmod 600），或设 DASHBOARD_TOKEN 环境变量。',
      '取值见 Vercel 项目 dashboard 的 Production 环境变量 DASHBOARD_TOKEN。',
    ].join('\n'),
  );
}

/** 带令牌请求 dashboard 内部接口。 */
function call(method, pathname, body) {
  const token = loadToken();
  const host = DASHBOARD_HOST;
  const ip = resolveIp(host);
  const url = `https://${host}${pathname}`;

  const args = [
    '-sS',
    '--resolve',
    `${host}:443:${ip}`,
    '--max-time',
    '120',
    '-X',
    method,
    '-H',
    `x-dashboard-token: ${token}`,
    '-w',
    '\n%{http_code}',
  ];
  if (body !== undefined) {
    args.push('-H', 'content-type: application/json', '-d', JSON.stringify(body));
  }
  args.push(url);

  const raw = execFileSync('curl', args, {
    encoding: 'utf8',
    maxBuffer: 32 * 1024 * 1024,
  });

  const nl = raw.lastIndexOf('\n');
  const status = Number(raw.slice(nl + 1).trim());
  const text = raw.slice(0, nl);

  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(`${method} ${pathname} → HTTP ${status}，返回不是 JSON：${text.slice(0, 300)}`);
  }

  if (status === 404) {
    throw new Error(
      `${method} ${pathname} → 404。两种可能：\n` +
        '  1) dashboard 上还没有这个路由 —— 先部署（git push，Vercel Git 集成为准）\n' +
        '  2) 令牌不对 —— 核对 ~/.config/games-site/dashboard-token 与 Vercel 的 DASHBOARD_TOKEN',
    );
  }
  if (status === 503) throw new Error(configError(data));
  if (!data.ok) throw new Error(describeError(data, status));
  return data;
}

const configError = (d) =>
  d?.error?.message ?? d?.error ?? 'DASHBOARD_TOKEN 未配置，接口已关闭（去 Vercel 加环境变量后重新部署）';

function describeError(data, status) {
  const e = data?.error;
  if (typeof e === 'string') return e;
  if (e?.message) return `${e.message}${e.code ? `（code ${e.code}）` : ''}`;
  return `HTTP ${status}：${JSON.stringify(data).slice(0, 400)}`;
}

/* ─── main ────────────────────────────────────────────────────────── */

function main() {
  if (process.argv.includes('--list')) {
    const d = call('GET', '/api/ga4/property');
    console.log(`账号下共 ${d.count} 个属性：`);
    for (const p of d.properties) console.log(`  ${p.propertyId}  ${p.displayName}`);
    return;
  }

  const delId = opt('--delete', null);
  if (delId) {
    const d = call('DELETE', `/api/ga4/property?id=${encodeURIComponent(delId)}`);
    console.log(`已删除属性 ${d.deleted}（GA4 侧进入回收站，35 天内可恢复）。`);
    return;
  }

  const name = opt('--name', null);
  if (!name) {
    console.error(
      [
        '用法：',
        '  node scripts/ga4-create-property.mjs --list',
        '  node scripts/ga4-create-property.mjs --name "Foo Wiki" [--siteurl foowiki.vercel.app]',
        '  node scripts/ga4-create-property.mjs --delete 123456789',
      ].join('\n'),
    );
    process.exit(1);
  }

  const siteUrl = opt('--siteurl', null) ?? undefined;
  const d = call('POST', '/api/ga4/property', { displayName: name, siteUrl });

  console.log('已创建 GA4 属性：');
  console.log(`  propertyId    : ${d.propertyId}`);
  console.log(`  measurementId : ${d.measurementId}`);
  console.log(`  propertyName  : ${d.propertyName}`);

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(
    OUT,
    JSON.stringify(
      {
        createdAt: new Date().toISOString(),
        displayName: name,
        siteUrl: siteUrl ?? null,
        propertyId: d.propertyId,
        measurementId: d.measurementId,
        propertyName: d.propertyName,
        streamName: d.streamName,
      },
      null,
      2,
    ),
  );
  console.log(`\n已写入 ${path.relative(REPO, OUT)}`);
  console.log(
    '下一步：把 propertyId / measurementId 写进 <site>/lib/seo-config.ts 与 dashboard/lib/sites.ts。',
  );
  console.log(
    '不用再单独给服务账号加该属性的读取者 —— 它是账号级「编辑者」，新属性自动继承。',
  );
}

try {
  main();
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
