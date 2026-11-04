/**
 * Google Search Console API 客户端（OAuth refresh token）。
 *
 * 为什么不用服务账号：GSC **没有账号级权限**，服务账号必须逐个属性加为「用户」，
 * 55 站就是 55 次人工，而且每月还有 +150 个新站。所以用拥有全部属性的那个
 * Google 账号做一次 OAuth 授权，之后所有调用都带这个 refresh token。
 * 对比：GA4 有账号级「编辑者」，所以 P2 走服务账号，这里不行。
 *
 * 凭证位置（都不入库）：
 *   ~/.config/google/gsc-oauth-client.json   GCP「桌面应用」客户端 ID（600）
 *   ~/.config/google/gsc-oauth.json          refresh token（600，gsc-auth.mjs 写入）
 *
 * ⚠️ 7 天陷阱：OAuth 同意屏幕停在「测试」状态时 refresh token 7 天就过期，
 * 自动化会每周静默失效。MUST 在 GCP 点「发布应用」转成「生产」状态。
 * 这里对 invalid_grant 单独抛 GscAuthError —— 要的是「明确报错停下」，
 * 不是「返回空数据让下游以为是 0」（见 docs/STRATEGY-数据接口接入.md 第七节）。
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export const CONFIG_DIR = path.join(os.homedir(), '.config', 'google');
export const CLIENT_FILE = path.join(CONFIG_DIR, 'gsc-oauth-client.json');
export const TOKEN_FILE = path.join(CONFIG_DIR, 'gsc-oauth.json');

export const SCOPE = 'https://www.googleapis.com/auth/webmasters';
const TOKEN_ENDPOINT = 'https://oauth2.googleapis.com/token';
export const API_BASE = 'https://searchconsole.googleapis.com/webmasters/v3';

/** 凭证问题单独区分：调用方要能把它和「这个站没数据」分开处理。 */
export class GscAuthError extends Error {
  constructor(message, { hint } = {}) {
    super(message);
    this.name = 'GscAuthError';
    this.hint = hint;
  }
}

function readJsonFile(file, what, hint) {
  if (!fs.existsSync(file)) {
    throw new GscAuthError(`缺少 ${what}：${file}`, { hint });
  }
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (err) {
    throw new GscAuthError(`${what} 不是合法 JSON：${file}（${err.message}）`);
  }
}

/**
 * 客户端 ID 文件（GCP 下载的原样文件）。
 * 校验放在这里，MUST NOT 塞进共用的读文件函数 —— token 文件里没有 client_id/client_secret，
 * 共用会让 --status 把「授权其实成功了」误报成凭证损坏。
 */
export function loadClient() {
  const parsed = readJsonFile(
    CLIENT_FILE,
    'GSC 客户端 ID',
    '去 GCP 建「桌面应用」类型的 OAuth 客户端 ID，下载 JSON 放到该路径并 chmod 600。步骤见 docs/STRATEGY-数据接口接入.md 6.2',
  );
  // GCP 下载的文件外面套一层 "installed"（桌面应用）/ "web"
  const raw = parsed.installed ?? parsed.web ?? parsed;
  if (!raw.client_id || !raw.client_secret) {
    throw new GscAuthError(`GSC 客户端 ID 里没有 client_id / client_secret：${CLIENT_FILE}`, {
      hint: '确认下载的是 OAuth 客户端 JSON，而不是服务账号密钥',
    });
  }
  return { ...raw, _type: parsed.web ? 'web' : 'installed' };
}

/** refresh token 文件（gsc-auth.mjs 自己写的），只有 obtainedAt / scope / refresh_token。 */
export function loadToken() {
  const t = readJsonFile(TOKEN_FILE, 'GSC refresh token', '先跑 node scripts/gsc-auth.mjs 完成一次授权');
  if (!t.refresh_token) {
    throw new GscAuthError(`refresh token 文件里没有 refresh_token：${TOKEN_FILE}`, {
      hint: '重新跑 node scripts/gsc-auth.mjs（授权时要带 prompt=consent 才会发新 refresh token）',
    });
  }
  return t;
}

/* ─── access token ─────────────────────────────────────────────────── */

let cached = null; // { token, expiresAt }

/**
 * 用 refresh token 换 access token（内存缓存到过期前 60 秒）。
 * invalid_grant = refresh token 已失效（7 天过期、被吊销、账号改密码），
 * 这种情况 MUST 报错停下，MUST NOT 吞掉。
 */
export async function getAccessToken({ force = false } = {}) {
  if (!force && cached && cached.expiresAt > Date.now() + 60_000) return cached.token;

  const client = loadClient();
  const { refresh_token } = loadToken();

  const res = await fetch(TOKEN_ENDPOINT, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: client.client_id,
      client_secret: client.client_secret,
      refresh_token,
      grant_type: 'refresh_token',
    }),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const code = data.error ?? `http_${res.status}`;
    if (code === 'invalid_grant') {
      throw new GscAuthError('GSC 授权已失效（invalid_grant）', {
        hint: [
          '常见原因：① OAuth 应用停在「测试」状态，refresh token 7 天过期；',
          '② 在 Google 账号安全页吊销过授权；③ 改过密码。',
          '处理：重新跑 node scripts/gsc-auth.mjs；如果反复 7 天失效，',
          '去 GCP → OAuth 同意屏幕 点「发布应用」转成「生产」状态。',
        ].join('\n'),
      });
    }
    throw new GscAuthError(`换取 access token 失败：${code} ${data.error_description ?? ''}`.trim());
  }

  cached = {
    token: data.access_token,
    expiresAt: Date.now() + (data.expires_in ?? 3600) * 1000,
  };
  return cached.token;
}

/* ─── API ─────────────────────────────────────────────────────────── */

/**
 * 调 GSC API。401 → GscAuthError；429/5xx → 退避重试一次后报错。
 * 不重试 403：GSC 的 403 多是「没这个属性的权限」，重试没意义。
 */
export async function gscRequest(pathname, { method = 'GET', body, retry = 1 } = {}) {
  const token = await getAccessToken();
  const res = await fetch(`${API_BASE}${pathname}`, {
    method,
    headers: {
      authorization: `Bearer ${token}`,
      ...(body ? { 'content-type': 'application/json' } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  if (res.status === 401) {
    // access token 可能刚过期，强制刷一次再判断
    if (retry > 0) {
      cached = null;
      await getAccessToken({ force: true });
      return gscRequest(pathname, { method, body, retry: retry - 1 });
    }
    throw new GscAuthError('GSC 返回 401，凭证无效', { hint: '重新跑 node scripts/gsc-auth.mjs' });
  }

  if ((res.status === 429 || res.status >= 500) && retry > 0) {
    await new Promise((r) => setTimeout(r, 2000));
    return gscRequest(pathname, { method, body, retry: retry - 1 });
  }

  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    throw new Error(`GSC ${method} ${pathname} → HTTP ${res.status}，返回不是 JSON：${text.slice(0, 300)}`);
  }

  if (!res.ok) {
    const msg = data?.error?.message ?? JSON.stringify(data).slice(0, 400);
    throw new Error(`GSC ${method} ${pathname} → HTTP ${res.status}：${msg}`);
  }
  return data;
}

/** 当前授权账号能看到的全部站点（`{ siteUrl, permissionLevel }[]`）。 */
export async function listSites() {
  const data = await gscRequest('/sites');
  return data.siteEntry ?? [];
}

/**
 * 搜索效果数据。
 * @param {string} siteUrl 形如 `https://aincradwiki.vercel.app/`（域属性则 `sc-domain:example.com`）
 * @param {object} body    searchanalytics.query 的请求体
 *   dimensions 只能从 ['query','page','country','device','date','searchAppearance'] 里挑，
 *   且不要一次全上——行数会爆，按维度分多次取。
 */
export async function searchAnalytics(siteUrl, body) {
  return gscRequest(`/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`, {
    method: 'POST',
    body,
  });
}

/** sitemap 列表（用来复核提交是否生效，不依赖提交接口的返回值）。 */
export async function listSitemaps(siteUrl) {
  const data = await gscRequest(`/sites/${encodeURIComponent(siteUrl)}/sitemaps`);
  return data.sitemap ?? [];
}

/**
 * 站点在 GSC 里的写法：我们全是 `*.vercel.app` 的 URL 前缀属性。
 * 台账里存的是裸域名，这里补成 `https://<host>/`。
 */
export function siteUrlOf(host) {
  const h = String(host).trim().replace(/^https?:\/\//i, '').replace(/\/+$/, '');
  if (h.startsWith('sc-domain:')) return h;
  return `https://${h}/`;
}
