/**
 * GA4 属性自动化：建属性 → 写站点配置 → 回填飞书人工表。
 *
 * 凭证只有一份 —— GA 私钥在 Vercel 环境变量里（Sensitive，`vercel env pull` 拉不出来），
 * 本地不导 JSON key，而是带共享令牌调 dashboard 的 `/api/ga4/property`
 * （dashboard/lib/ga-admin.ts 用已有凭证代建）。
 *
 * 令牌：`DASHBOARD_TOKEN` 环境变量，或 `~/.config/games-site/dashboard-token`（600）。
 *
 * 三件事的顺序不能换：
 *   1. 建属性（拿到 measurementId / propertyId）
 *   2. 写 `<site>/lib/seo-config.ts` + `dashboard/lib/sites.ts`（走 set-ga4-ids.mjs）
 *   3. 回填飞书「站点台账(人工)」两列 —— 这一列是人工表里唯一还标着「人工填」的 GA4 项，
 *      不回填的话「自动化状态」永远停在「待补填」，20:00 的回填脚本也会以为没填。
 *
 * 幂等：同一个站重复跑会建出第二个属性，所以调用方应先看 `.agent/ga4-ids.json` 里有没有。
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { DASHBOARD_HOST, resolveIp } from './dashboard-traffic.mjs';
import {
  BASE_TOKEN,
  cellScalar,
  lark,
  ledgerHost,
  ledgerHostOfDir,
  listTables,
  manualTableName,
  monthName,
  siteDirOf,
} from './month-ledger.mjs';

const REPO = path.resolve(import.meta.dirname, '..', '..');

/** 已建好的 GA4 映射（`{ "<siteDir>": { gaId, propertyId } }`），也是 set-ga4-ids.mjs 的入参格式。 */
export const GA_IDS_FILE = path.join(REPO, '.agent', 'ga4-ids.json');

export function loadDashboardToken() {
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

/**
 * 带令牌请求 dashboard 内部接口。
 * 本机 DNS 会把 `*.vercel.app` 污染到错误 IP，所以先 `dig @1.1.1.1` 拿真 IP 再 `--resolve` 锁死。
 */
export function dashboardCall(method, pathname, body) {
  const token = loadDashboardToken();
  const host = DASHBOARD_HOST;
  const ip = resolveIp(host);

  const args = [
    '-sS',
    '--resolve', `${host}:443:${ip}`,
    '--max-time', '120',
    '-X', method,
    '-H', `x-dashboard-token: ${token}`,
    '-w', '\n%{http_code}',
  ];
  if (body !== undefined) {
    args.push('-H', 'content-type: application/json', '-d', JSON.stringify(body));
  }
  args.push(`https://${host}${pathname}`);

  const raw = execFileSync('curl', args, { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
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
  if (status === 503) {
    throw new Error(
      data?.error?.message ??
        data?.error ??
        'DASHBOARD_TOKEN 未配置，接口已关闭（去 Vercel 加环境变量后重新部署）',
    );
  }
  if (!data.ok) {
    const e = data?.error;
    const msg = typeof e === 'string' ? e : e?.message ?? JSON.stringify(data).slice(0, 400);
    throw new Error(`${msg}${e?.code ? `（code ${e.code}）` : ''}`);
  }
  return data;
}

/** 读 `.agent/ga4-ids.json`（不存在则空表）。 */
export function readGaIds(file = GA_IDS_FILE) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return {};
  }
}

/** 把 `{ gaId, propertyId }` 合并进 `.agent/ga4-ids.json`，返回整张表。 */
export function mergeGaIds(dir, { gaId, propertyId }, file = GA_IDS_FILE) {
  const map = readGaIds(file);
  map[dir] = { gaId, propertyId };
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(map, null, 2)}\n`);
  return map;
}

/**
 * 调 set-ga4-ids.mjs 落地到 seo-config.ts + dashboard/lib/sites.ts。
 *
 * 传 `only`（站点目录）时只落这一个站：`.agent/ga4-ids.json` 是累积表，
 * 全量跑会把几十个老站逐条打一遍「无需改动」，把真正的输出冲掉。
 */
export function applyGaIds(file = GA_IDS_FILE, { dryRun = false, only = null } = {}) {
  let input = file;
  if (only) {
    const map = readGaIds(file);
    if (!map[only]) throw new Error(`${only} 不在 ${path.relative(REPO, file)} 里`);
    input = path.join(path.dirname(file), `.apply-${only}.json`);
    fs.writeFileSync(input, JSON.stringify({ [only]: map[only] }, null, 2));
  }
  const args = [path.join(REPO, 'scripts', 'set-ga4-ids.mjs'), path.relative(REPO, input)];
  if (dryRun) args.push('--dry-run');
  try {
    execFileSync(process.execPath, args, { cwd: REPO, stdio: 'inherit' });
  } finally {
    if (only) fs.rmSync(input, { force: true });
  }
}

/** 读一张飞书表的全部行：`{ 字段名: 标量 }` + record_id。 */
function readTable(tableId) {
  const rows = [];
  let offset = 0;
  for (;;) {
    const data = lark(
      [
        'base', '+record-list',
        '--base-token', BASE_TOKEN,
        '--table-id', tableId,
        '--format', 'json',
        '--limit', '200',
        '--offset', String(offset),
      ],
      { cwd: REPO },
    );
    const fields = data.fields ?? [];
    const ids = data.record_id_list ?? [];
    (data.data ?? []).forEach((cells, i) => {
      const row = { __record: ids[i] };
      fields.forEach((name, c) => {
        const v = cellScalar(cells[c]);
        row[name] = v == null ? '' : String(v);
      });
      rows.push(row);
    });
    if (!data.has_more || (data.data ?? []).length === 0) break;
    offset += data.data.length;
  }
  return rows;
}

/**
 * 把 GA4 两个 ID 回填进「站点台账(人工)」对应行。
 *
 * 行不存在时默认**不建行**（建行是 `sync-ledger-manual.mjs` 的职责，重复建会撞成两行）。
 * 但建站时人工表里必然还没有这个新站，而 GA4 是那一刻就拿到值的 —— 所以
 * `createIfMissing` 打开时按同一个口径（`站点` 写裸域名）补一行，只带 GA4 两列。
 * 之后 `sync-ledger-manual.mjs` 看到这一行已存在，就不会再建第二行。
 */
export function backfillManualLedger(
  dir,
  { gaId, propertyId },
  { month = monthName(), host = null, createIfMissing = false } = {},
) {
  const wanted = manualTableName(month);
  const table = listTables(BASE_TOKEN, REPO).find((t) => t.name === wanted);
  if (!table) return { updated: false, reason: `找不到飞书表「${wanted}」（先跑 roll-month-ledger.mjs）` };

  const rows = readTable(table.id);
  const hit = rows.find((r) => siteDirOf(r['站点']) === dir);
  if (!hit) {
    if (!createIfMissing) {
      return { updated: false, reason: `「${wanted}」里没有 ${dir} 这一行（先跑 sync-ledger-manual.mjs 补行）` };
    }
    lark(
      [
        'base', '+record-batch-create',
        '--base-token', BASE_TOKEN,
        '--table-id', table.id,
        '--json',
        JSON.stringify({
          create_records: [
            { 站点: host ? ledgerHost(host) : ledgerHostOfDir(dir), 'GA4-measurementID': gaId, 'GA4-propertyID': propertyId },
          ],
        }),
      ],
      { cwd: REPO },
    );
    return { updated: true, created: true, table: wanted };
  }

  if ((hit['GA4-measurementID'] || '') === gaId && (hit['GA4-propertyID'] || '') === propertyId) {
    return { updated: false, unchanged: true, reason: '两列已是同一组值' };
  }

  lark(
    [
      'base', '+record-batch-update',
      '--base-token', BASE_TOKEN,
      '--table-id', table.id,
      '--json',
      JSON.stringify({
        update_records: { [hit.__record]: { 'GA4-measurementID': gaId, 'GA4-propertyID': propertyId } },
      }),
    ],
    { cwd: REPO },
  );
  return { updated: true, table: wanted };
}

/**
 * 一步到位：建属性 → 写站点 + dashboard → 回填飞书。**不幂等**，调用方自己判重。
 *
 * @returns {Promise<{propertyId: string, measurementId: string, ledger: object}>}
 */
export async function createPropertyForSite({
  dir,
  displayName,
  siteUrl,
  month = monthName(),
  host = siteUrl ?? ledgerHostOfDir(dir),
}) {
  const d = dashboardCall('POST', '/api/ga4/property', { displayName, siteUrl });
  const ids = { gaId: d.measurementId, propertyId: d.propertyId };

  mergeGaIds(dir, ids);
  applyGaIds(GA_IDS_FILE, { only: dir });
  const ledger = backfillManualLedger(dir, ids, { month, host, createIfMissing: true });

  return { ...ids, propertyName: d.propertyName, streamName: d.streamName, ledger };
}
