#!/usr/bin/env node
/**
 * GSC 授权与自检。
 *
 *   node scripts/gsc-auth.mjs            # 走一遍 OAuth，写 ~/.config/google/gsc-oauth.json
 *   node scripts/gsc-auth.mjs --status   # 自检：token 还有效吗、能看到几个站点、跟台账对得上吗
 *   node scripts/gsc-auth.mjs --check    # 只看凭证文件在不在（打印指纹，不打印内容）
 *
 * 前置（人工，见 docs/STRATEGY-数据接口接入.md 6.2）：
 *   1. GCP 项目 midyear-psyche-501006-c0 → 启用 Google Search Console API
 *   2. OAuth 同意屏幕 → 外部 → 填应用名 → **点「发布应用」转成「生产」**
 *      （停在「测试」状态时 refresh token 7 天过期，自动化会每周静默失效）
 *   3. 凭据 → OAuth 客户端 ID → 桌面应用 → 下载 JSON
 *      → 存 ~/.config/google/gsc-oauth-client.json（chmod 600）
 *
 * 为什么走 OAuth 不走服务账号：GSC 没有账号级权限，服务账号要逐个属性加人，
 * 55 站不可持续。详见 scripts/lib/gsc.mjs 文件头。
 */

import fs from 'node:fs';
import http from 'node:http';
import crypto from 'node:crypto';
import path from 'node:path';
import { spawn } from 'node:child_process';
import {
  CONFIG_DIR,
  CLIENT_FILE,
  TOKEN_FILE,
  SCOPE,
  GscAuthError,
  listSites,
  loadClient,
} from './lib/gsc.mjs';
import { BASE_TOKEN, cellScalar, lark, listTables, manualTableName, monthName } from './lib/month-ledger.mjs';

const REPO = path.resolve(import.meta.dirname, '..');
const has = (f) => process.argv.includes(f);

/* ─── 指纹（核对凭证用，不打印内容） ──────────────────────────────── */

function fingerprint(file) {
  if (!fs.existsSync(file)) return `✗ 不存在：${file}`;
  const buf = fs.readFileSync(file);
  const mode = (fs.statSync(file).mode & 0o777).toString(8);
  const sha = crypto.createHash('sha256').update(buf).digest('hex').slice(0, 8);
  return `✓ ${path.basename(file)}  ${buf.length}B  chmod ${mode}  sha256:${sha}…`;
}

function checkFiles() {
  const hasClient = fs.existsSync(CLIENT_FILE);
  const hasToken = fs.existsSync(TOKEN_FILE);

  console.log('凭证文件：');
  console.log(`  ${hasClient ? fingerprint(CLIENT_FILE) : `○ 缺少客户端 ID：${CLIENT_FILE}`}`);
  // 还没授权时没这个文件是正常状态，别打成「✗ 不存在」吓人
  console.log(
    `  ${hasToken ? fingerprint(TOKEN_FILE) : `○ 尚未生成：${TOKEN_FILE}（跑 node scripts/gsc-auth.mjs 授权后才有）`}`,
  );
  console.log(`\n目录：${CONFIG_DIR}`);

  let typeOk = true;
  if (hasClient) {
    const c = loadClient();
    typeOk = c._type !== 'web';
    if (typeOk) {
      console.log(`客户端类型：${c._type}（桌面应用 ✓）`);
    } else {
      // 2026-11-04 实际踩到：控制台默认停在「Web 应用」，下回来的人别再撞
      console.log(
        [
          '客户端类型：web ✗ —— 这不是「桌面应用」',
          '',
          '本脚本用本机回环 http://127.0.0.1:8765/oauth2callback 接回调，',
          '只有「桌面应用」类型允许免登记重定向 URI。回 GCP：',
          '  1. 凭据 → 删掉这个「Web 应用」客户端',
          '  2. 创建凭据 → OAuth 客户端 ID → 应用类型选「桌面应用」',
          `  3. 下载 JSON 覆盖 ${CLIENT_FILE}，chmod 600`,
          '  4. 重跑 node scripts/gsc-auth.mjs --check',
        ].join('\n'),
      );
    }
  }
  if (hasToken) {
    const t = JSON.parse(fs.readFileSync(TOKEN_FILE, 'utf8'));
    console.log(`授权时间：${t.obtainedAt ?? '未知'}    scope：${t.scope ?? '未知'}`);
  }
  return hasClient && hasToken && typeOk;
}

/* ─── 授权流程 ───────────────────────────────────────────────────── */

const PORT = 8765;
const REDIRECT = `http://127.0.0.1:${PORT}/oauth2callback`;

function authUrl(client) {
  const u = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  u.searchParams.set('client_id', client.client_id);
  u.searchParams.set('redirect_uri', REDIRECT);
  u.searchParams.set('response_type', 'code');
  u.searchParams.set('scope', SCOPE);
  // 不带 offline 不给 refresh_token；不带 consent 第二次授权可能直接复用旧 token 不返回新的
  u.searchParams.set('access_type', 'offline');
  u.searchParams.set('prompt', 'consent');
  return u.toString();
}

async function runAuth() {
  if (!fs.existsSync(CLIENT_FILE)) {
    throw new GscAuthError(`缺少客户端 ID 文件：${CLIENT_FILE}`, {
      hint: '先按 docs/STRATEGY-数据接口接入.md 6.2 在 GCP 建「桌面应用」OAuth 客户端，下载 JSON 放到该路径并 chmod 600',
    });
  }
  const client = loadClient();
  if (client._type === 'web') {
    throw new GscAuthError('这是「Web 应用」类型的客户端，桌面授权流程用不了', {
      hint: `请回 GCP 重新创建类型为「桌面应用」的 OAuth 客户端 ID，并覆盖 ${CLIENT_FILE}`,
    });
  }

  const url = authUrl(client);
  console.log('⚠️  授权账号 MUST 是 zhaoq8278@gmail.com（Chrome Profile 2 / ego Profile 7）。');
  console.log('    别用默认浏览器直接打开：2026-12-02 就是这么串到别的账号，/sites 变 0 且不报错。');
  console.log('    推荐：把下面 URL 拿到 ego-browser（profileId=7）里打开；或加 --no-open 只打印。\n');
  console.log('浏览器会打开授权页；没自动打开就手动复制下面这行：\n');
  console.log(`  ${url}\n`);
  console.log(`回调地址固定为 ${REDIRECT}（授权期间这个终端别关）`);

  if (!has('--no-open')) spawn('open', [url], { stdio: 'ignore', detached: true }).unref?.();

  const code = await new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const u = new URL(req.url, `http://127.0.0.1:${PORT}`);
      if (u.pathname !== '/oauth2callback') {
        res.writeHead(404).end('not found');
        return;
      }
      const err = u.searchParams.get('error');
      const c = u.searchParams.get('code');
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      res.end(
        err
          ? `<h2>授权失败：${err}</h2><p>回到终端看错误。</p>`
          : '<h2>授权完成</h2><p>可以关掉这个页面，回终端。</p>',
      );
      server.close();
      if (err) reject(new GscAuthError(`授权被拒绝：${err}`));
      else if (!c) reject(new GscAuthError('回调里没有 code'));
      else resolve(c);
    });
    server.on('error', (e) =>
      reject(
        new GscAuthError(`本地端口 ${PORT} 起不来：${e.message}`, {
          hint: `换个端口改 scripts/gsc-auth.mjs 的 PORT，或先关掉占用 ${PORT} 的程序`,
        }),
      ),
    );
    server.listen(PORT, '127.0.0.1');
    console.log(`\n等待回调…（5 分钟内没反应就重跑本命令）`);
  });

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: client.client_id,
      client_secret: client.client_secret,
      redirect_uri: REDIRECT,
      grant_type: 'authorization_code',
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.refresh_token) {
    throw new GscAuthError(
      `换 refresh token 失败：${data.error ?? res.status} ${data.error_description ?? ''}`.trim(),
    );
  }

  fs.mkdirSync(path.dirname(TOKEN_FILE), { recursive: true });
  fs.writeFileSync(
    TOKEN_FILE,
    `${JSON.stringify(
      {
        obtainedAt: new Date().toISOString(),
        scope: data.scope,
        refresh_token: data.refresh_token,
      },
      null,
      2,
    )}\n`,
    { mode: 0o600 },
  );
  fs.chmodSync(TOKEN_FILE, 0o600);

  console.log(`\n✓ 已写入 ${TOKEN_FILE}（600）`);
  console.log('下一步：node scripts/gsc-auth.mjs --status   ← 确认能看到几个站点');
}

/* ─── 自检 ───────────────────────────────────────────────────────── */

/** GSC 里的 `siteUrl` 归一成裸域名，便于跟台账的 `站点` 列对比。 */
function hostOf(siteUrl) {
  return String(siteUrl)
    .replace(/^sc-domain:/i, '')
    .replace(/^https?:\/\//i, '')
    .replace(/\/+$/, '')
    .toLowerCase();
}

/** 飞书人工表里 `GSC` 列非空的行 —— 用来和 GSC 账号里的属性逐站对账。 */
function ledgerGscRows() {
  try {
    const name = manualTableName(monthName());
    const table = listTables(BASE_TOKEN, REPO).find((t) => t.name === name);
    if (!table) return { rows: null, reason: `找不到表「${name}」（新月份先跑 roll-month-ledger.mjs）` };
    const data = lark(
      ['base', '+record-list', '--base-token', BASE_TOKEN, '--table-id', table.id,
       '--format', 'json', '--limit', '200'],
      { cwd: REPO },
    );
    const fields = data.fields ?? [];
    const iSite = fields.indexOf('站点');
    const iGsc = fields.indexOf('GSC');
    const iDay = fields.indexOf('上线日');
    if (iSite === -1 || iGsc === -1) return { rows: null, reason: `「${name}」里没有 站点/GSC 列` };
    const rows = (data.data ?? [])
      .map((cells) => ({
        site: hostOf(cellScalar(cells[iSite]) ?? ''),
        gsc: String(cellScalar(cells[iGsc]) ?? '').trim(),
        day: String(cellScalar(iDay === -1 ? '' : cells[iDay]) ?? '').slice(0, 10),
      }))
      .filter((r) => r.site);
    return { rows, table: name };
  } catch (err) {
    return { rows: null, reason: err.message.split('\n')[0] };
  }
}

async function runStatus() {
  console.log('GSC 自检\n');
  checkFiles();
  console.log('');

  const sites = await listSites();
  const owned = sites.filter((s) => s.permissionLevel !== 'siteUnverifiedUser');
  console.log(`授权账号能看到 ${sites.length} 个属性（其中已验证 ${owned.length} 个）`);
  if (sites.length === 0) {
    console.log('⚠️ 一个都没有 —— 这个 Google 账号不是那些属性的所有者/用户');
    return;
  }

  const ledger = ledgerGscRows();
  console.log('');
  if (!ledger.rows) {
    console.log(`对账跳过：${ledger.reason}`);
    return;
  }

  const inGsc = new Map(sites.map((s) => [hostOf(s.siteUrl), s.permissionLevel]));
  const claimed = ledger.rows.filter((r) => r.gsc); // 台账填了 GSC=是 的
  const missing = claimed.filter((r) => !inGsc.has(r.site));
  const matched = claimed.length - missing.length;
  const foreign = [...inGsc.keys()].filter((h) => !ledger.rows.some((r) => r.site === h));

  if (missing.length === 0 && foreign.length === 0) {
    console.log(`✓ 与飞书「${ledger.table}」GSC=是 的 ${claimed.length} 行完全对上 —— 全部在同一账号下`);
  } else {
    console.log(`飞书「${ledger.table}」GSC=是 ${claimed.length} 行，对得上 ${matched} 行`);
    if (missing.length) {
      // 老站最可能是建在第二个 Google 账号下 —— 直接点名，省得每次手跑 diff
      console.log(`\n⚠️ ${missing.length} 个台账填了 GSC=是、但这个账号里没有：`);
      for (const r of missing) console.log(`   ${r.site.padEnd(36)} 上线日 ${r.day || '—'}`);
      console.log('\n   要么当年建在另一个 Google 账号下，要么其实是照抄填的。');
      console.log(`   确认后二选一：① 用那个账号登录 GSC，把这 ${missing.length} 个属性加本账号为「完整」用户；`);
      console.log('   ② 本账号重新添加 URL 前缀属性（验证文件已在站里，可直接验证）。');
    }
    if (foreign.length) {
      console.log(`\nℹ️ 账号里另有 ${foreign.length} 个不属于本项目的属性（忽略即可）：`);
      for (const h of foreign) console.log(`   ${h}`);
    }
  }
}

/* ─── main ───────────────────────────────────────────────────────── */

try {
  // --check 缺文件时退出码 1：让「每日第一件事」能拿它当门禁，而不是靠人肉读屏幕
  if (has('--check')) {
    if (!checkFiles()) process.exit(1);
  } else if (has('--status')) await runStatus();
  else await runAuth();
} catch (err) {
  console.error(`\n✗ ${err.message}`);
  if (err.hint) console.error(`\n${err.hint}`);
  process.exit(1);
}
