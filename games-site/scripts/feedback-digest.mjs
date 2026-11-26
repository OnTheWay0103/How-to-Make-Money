#!/usr/bin/env node
/**
 * feedback-digest.mjs — 把用户反馈邮件（手动导出的 mbox / .eml）整理成可读摘要
 *
 * 为什么手动导出：反馈邮箱 zhaoq8278@gmail.com 是个人 Gmail，不把凭据交给脚本。
 * 你在 Gmail 里打完标签后导出 mbox（Google Takeout → 邮件 → 仅选该标签），
 * 或单封「下载邮件」得到 .eml，然后跑本脚本。脚本只读本地文件、不联网。
 *
 * 用法：
 *   node scripts/feedback-digest.mjs --mbox ~/Desktop/feedback.mbox
 *   node scripts/feedback-digest.mjs --dir ~/Desktop/feedback-eml/
 *   node scripts/feedback-digest.mjs --mbox ... --write      # 写 logs/feedback-digest-YYYY-MM-DD.md
 *   node scripts/feedback-digest.mjs --mbox ... --json       # 输出 JSON（供后续消费）
 *
 * 口径：
 *   - 发件人只保留域名（user@example.com → example.com），报告里不落个人邮箱。
 *   - 分类是关键词启发式（纠错 / 内容建议 / 技术问题 / 隐私 / 其他），最终以人工看正文为准。
 *   - 站点识别：优先读 subject 里的 `Feedback - <站名>`（页脚 mailto 自带），
 *     否则用站点目录名在正文里做整词匹配。
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const argv = process.argv.slice(2);
const has = (f) => argv.includes(f);
const val = (f, d) => {
  const i = argv.indexOf(f);
  return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : d;
};

const MBOX = val('--mbox');
const DIR = val('--dir');
const WRITE = has('--write');
const JSON_OUT = has('--json');
if (!MBOX && !DIR) {
  console.error('用法：--mbox <file.mbox> 或 --dir <eml 目录> [--write] [--json]');
  process.exit(2);
}

/* ─── 解码工具 ─────────────────────────────────────────────────────────── */

function decodeRfc2047(s) {
  return s.replace(/=\?([^?]+)\?([BbQq])\?([^?]*)\?=/g, (_, charset, enc, text) => {
    try {
      const buf =
        enc.toUpperCase() === 'B'
          ? Buffer.from(text, 'base64')
          : Buffer.from(
              text.replace(/_/g, ' ').replace(/=([0-9A-Fa-f]{2})/g, (__, h) => String.fromCharCode(parseInt(h, 16))),
              'binary',
            );
      return buf.toString(/utf-?8/i.test(charset) ? 'utf8' : 'latin1');
    } catch {
      return text;
    }
  });
}

function decodeQuotedPrintable(s) {
  return Buffer.from(
    s.replace(/=\r?\n/g, '').replace(/=([0-9A-Fa-f]{2})/g, (__, h) => String.fromCharCode(parseInt(h, 16))),
    'binary',
  ).toString('utf8');
}

function stripHtml(s) {
  return s
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function unfold(head) {
  return head.replace(/\r?\n[ \t]+/g, ' ');
}

function parseHeaders(head) {
  const headers = {};
  for (const line of unfold(head).split(/\r?\n/)) {
    const m = line.match(/^([\w-]+):\s*([\s\S]*)$/);
    if (m) headers[m[1].toLowerCase()] = m[2].trim();
  }
  return headers;
}

/** 从 MIME 正文里取纯文本；multipart 递归，优先 text/plain，退回 text/html 去标签 */
function extractText(headers, body) {
  const ctype = (headers['content-type'] || 'text/plain').toLowerCase();
  const enc = (headers['content-transfer-encoding'] || '').toLowerCase();

  const boundary = /boundary="?([^";]+)"?/.exec(ctype)?.[1];
  if (boundary) {
    const parts = body.split(new RegExp(`--${boundary.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:--)?`));
    let html = null;
    for (const part of parts) {
      const m = part.match(/^([\s\S]*?)\r?\n\r?\n([\s\S]*)$/);
      if (!m) continue;
      const h = parseHeaders(m[1]);
      const t = (h['content-type'] || '').toLowerCase();
      const text = extractText(h, m[2]);
      if (t.includes('text/plain') && text.trim()) return text;
      if (t.includes('text/html') && !html) html = text;
    }
    return html || '';
  }

  let text = body;
  if (enc.includes('base64')) text = Buffer.from(body.replace(/\s/g, ''), 'base64').toString('utf8');
  else if (enc.includes('quoted-printable')) text = decodeQuotedPrintable(body);
  if (ctype.includes('text/html')) text = stripHtml(text);
  return text;
}

function parseMessage(raw) {
  const cut = raw.search(/\r?\n\r?\n/);
  const head = cut < 0 ? raw : raw.slice(0, cut);
  const body = cut < 0 ? '' : raw.slice(cut).replace(/^\r?\n\r?\n/, '');
  const headers = parseHeaders(head);
  const text = extractText(headers, body).replace(/\r/g, '').trim();
  return {
    subject: decodeRfc2047(headers.subject || '(无主题)'),
    from: decodeRfc2047(headers.from || ''),
    date: decodeRfc2047(headers.date || ''),
    text,
  };
}

function readMbox(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const chunks = raw.split(/\n(?=From )/g).map((c) => c.replace(/^From [^\n]*\n/, ''));
  return chunks
    .map((c) => c.replace(/^>From /gm, 'From '))
    .filter((c) => /^[\w-]+:/m.test(c))
    .map(parseMessage);
}

function readDir(dir) {
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(eml|txt)$/i.test(f))
    .map((f) => parseMessage(fs.readFileSync(path.join(dir, f), 'utf8')));
}

/* ─── 分类 / 站点识别 / 主题 ───────────────────────────────────────────── */

const RULES = [
  { key: 'technical', re: /(broken|not work|not load|doesn.?t work|error|404|crash|bug|slow|wrong link|打不开|报错|崩溃|加载失败|链接错误|显示不出)/i },
  { key: 'correction', re: /(incorrect|mistake|typo|outdated|out of date|wrong|error in|fix|update the|纠正|错误|写错|不准确|过期|更新一下|数据不对)/i },
  { key: 'request', re: /(please (add|cover|write)|add a guide|would like|suggest|request|can you (add|cover)|missing|希望|建议|能否|能不能|加一篇|补一篇|想看|缺少)/i },
  { key: 'privacy', re: /(privacy|gdpr|personal data|delete my|隐私|个人信息|删除我的)/i },
];
const CAT_LABEL = {
  technical: '技术问题',
  correction: '内容纠错',
  request: '内容建议',
  privacy: '隐私',
  other: '其他',
};

function classify(text) {
  for (const r of RULES) if (r.re.test(text)) return r.key;
  return 'other';
}

const SITE_NAMES = fs
  .readdirSync(ROOT)
  .filter((d) => d.endsWith('wiki') && fs.statSync(path.join(ROOT, d)).isDirectory())
  .map((d) => {
    let name = d.replace(/wiki$/, '');
    // 展示名以页脚版权行为准（如 "Mistfall Hunter Wiki"），比目录 slug 好读；
    // 取不到就退回 slug。
    const footer = path.join(ROOT, d, 'components', 'Footer.tsx');
    if (fs.existsSync(footer)) {
      const m = fs.readFileSync(footer, 'utf8').match(/&copy;\s*\d{4}\s+([^.]+)\./);
      if (m) name = m[1].trim();
    }
    const keys = [...new Set([d.replace(/wiki$/, ''), name.replace(/\s*wiki$/i, '')])];
    return { slug: d, name, keys };
  });

function detectSite(subject, text) {
  const pref = /^Feedback\s*-\s*(.+)$/i.exec(subject.trim());
  if (pref) return pref[1].trim();
  const hay = `${subject}\n${text}`.toLowerCase();
  const normHay = hay.replace(/[^a-z0-9]/g, '');
  let best = null;
  for (const s of SITE_NAMES) {
    for (const key of s.keys) {
      // 目录名是连写（mistfallhunter），用户正文通常带空格（mistfall hunter）→ 去符号后比对。
      // 短名字（fish / crack 这类 4~5 字符）只认整词，避免 fishing / cracking 误命中。
      const n = key.replace(/[^a-z0-9]/g, '');
      if (!n) continue;
      const hit =
        n.length >= 6
          ? normHay.includes(n)
          : new RegExp(`\\b${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(hay);
      if (hit && (!best || n.length > best.length)) best = { name: s.name, length: n.length };
    }
  }
  return best?.name || '未识别';
}

/* 本地日期（MUST NOT 用 toISOString 的 UTC 日期：凌晨跑会写成前一天，
   2026-10-26 07:55 CST 实测过这个坑）。 */
function localDate(d) {
  const x = d instanceof Date ? d : new Date(d);
  if (Number.isNaN(x.getTime())) return '—';
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
}

const STOP = new Set(
  ('the and for you your this that with have has are was were from they their there here what when where which how not but can could would should about into just like get got use used using one two also more most some any all our out new now than then them these those it its is be been being do does did to of in on at by as or if we i my me our us please thanks thank hello hi dear site page guide guides game games wiki').split(
    /\s+/,
  ),
);

function topTopics(messages) {
  const freq = new Map();
  for (const m of messages) {
    const words = m.text
      .toLowerCase()
      .replace(/https?:\/\/\S+/g, ' ')
      .replace(/[^a-z0-9\s'-]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 3 && !STOP.has(w) && !/^\d+$/.test(w));
    for (let i = 0; i < words.length - 1; i++) {
      const phrase = `${words[i]} ${words[i + 1]}`;
      freq.set(phrase, (freq.get(phrase) || 0) + 1);
    }
  }
  return [...freq.entries()]
    .filter(([, n]) => n >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20);
}

/* ─── 汇总 ─────────────────────────────────────────────────────────────── */

const messages = (MBOX ? readMbox(MBOX) : readDir(DIR)).map((m) => {
  const text = m.text || '';
  return {
    ...m,
    category: classify(`${m.subject}\n${text}`),
    site: detectSite(m.subject, text),
    fromDomain: (m.from.match(/@([\w.-]+)/) || [])[1] || '未知',
    snippet: text.replace(/\s+/g, ' ').slice(0, 160),
  };
});

const byCat = {};
const bySite = {};
for (const m of messages) {
  byCat[m.category] = (byCat[m.category] || 0) + 1;
  bySite[m.site] = (bySite[m.site] || 0) + 1;
}
const topics = topTopics(messages);
const dates = messages
  .map((m) => Date.parse(m.date))
  .filter((n) => Number.isFinite(n))
  .sort((a, b) => a - b);

const payload = {
  generatedAt: new Date().toISOString(),
  generatedDate: localDate(new Date()),
  source: MBOX || DIR,
  total: messages.length,
  range: dates.length ? { from: localDate(dates[0]), to: localDate(dates.at(-1)) } : null,
  byCategory: Object.fromEntries(Object.entries(byCat).sort((a, b) => b[1] - a[1])),
  bySite: Object.fromEntries(Object.entries(bySite).sort((a, b) => b[1] - a[1])),
  topics,
  messages: messages.map((m) => ({
    date: localDate(m.date),
    site: m.site,
    category: m.category,
    fromDomain: m.fromDomain,
    subject: m.subject,
    snippet: m.snippet,
  })),
};

if (JSON_OUT) {
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}

const pct = (n) => (payload.total ? `${Math.round((n / payload.total) * 100)}%` : '0%');
const lines = [
  `# 用户反馈摘要 ${payload.generatedDate}`,
  '',
  `> 来源：\`${payload.source}\` ｜ 邮件 **${payload.total}** 封` +
    (payload.range ? ` ｜ 时间跨度 ${payload.range.from} ~ ${payload.range.to}` : ''),
  '> 分类是关键词启发式；发件人只保留域名，报告里不落个人邮箱。',
  '',
  '## 分类',
  '',
  '| 类型 | 数量 | 占比 |',
  '|---|---:|---:|',
  ...Object.entries(payload.byCategory).map(([k, n]) => `| ${CAT_LABEL[k] || k} | ${n} | ${pct(n)} |`),
  '',
  '## 按站点',
  '',
  '| 站点 | 邮件数 |',
  '|---|---:|',
  ...Object.entries(payload.bySite).map(([k, n]) => `| ${k} | ${n} |`),
  '',
  '## 高频主题（正文二元词组，已去停用词，≥2 次）',
  '',
  ...(topics.length ? topics.map(([t, n]) => `- ${t}（${n}）`) : ['- 暂无可统计的高频词组']),
  '',
  '## 来信清单',
  '',
  '| 日期 | 站点 | 分类 | 主题 | 发件域名 |',
  '|---|---|---|---|---|',
  ...payload.messages.map(
    (m) => `| ${m.date} | ${m.site} | ${CAT_LABEL[m.category] || m.category} | ${m.subject.replace(/\|/g, '\\|')} | ${m.fromDomain} |`,
  ),
  '',
];

const md = lines.join('\n');
if (WRITE) {
  const out = path.join(ROOT, 'logs', `feedback-digest-${payload.generatedDate}.md`);
  fs.writeFileSync(out, md);
  console.log(`写入 ${path.relative(ROOT, out)}（${payload.total} 封）`);
} else {
  console.log(md);
}
