#!/usr/bin/env node
/**
 * new-site.mjs — 从 templates/wiki-base 生成一个新 wiki 站。
 *
 *   node scripts/new-site.mjs \
 *     --slug witchspire --name "Witchspire" \
 *     --developer "Studio X" --publisher "Studio X" \
 *     --release-date 2026-10-01 \
 *     [--steam-id 1234567] [--domain witchspirewiki.vercel.app] \
 *     [--description "..."] [--genre-line "..."] [--no-codes] \
 *     [--dir witchspirewiki] [--force] [--dry-run] [--no-ga4]
 *
 * 做「复制 + 替换占位符 + 改包名 + 建 GA4 属性」。
 * （2026-11-03 起 GA4 不再是人工步骤：服务账号已是账号级编辑者，
 *   scripts/ga4-create-property.mjs 能直接建属性、写 seo-config.ts /
 *   dashboard/lib/sites.ts、回填飞书人工表。`--no-ga4` 可跳过。）
 * 内容、GSC、部署、台账仍按 docs/STRATEGY-内容生产.md 与 SOP-游戏攻略站上线.md 走。
 */

import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';
import { readGaIds } from './lib/ga4-property.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const TEMPLATE = path.join(REPO_ROOT, 'templates', 'wiki-base');

const SKIP_DIRS = new Set(['node_modules', '.next', '.vercel', '.git', 'out', 'dist']);

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    const key = argv[i];
    if (!key.startsWith('--')) throw new Error(`无法识别的参数: ${key}`);
    const name = key.slice(2);
    if (name === 'force' || name === 'dry-run' || name === 'no-codes' || name === 'no-ga4') {
      args[name] = true;
      continue;
    }
    const value = argv[++i];
    if (value === undefined || value.startsWith('--')) throw new Error(`--${name} 缺少值`);
    args[name] = value;
  }
  return args;
}

function fail(msg) {
  console.error(`✗ ${msg}`);
  process.exit(1);
}

const args = parseArgs(process.argv);

for (const required of ['slug', 'name', 'developer', 'publisher', 'release-date']) {
  if (!args[required]) fail(`缺少必填参数 --${required}`);
}

const slug = args.slug;
if (!/^[a-z0-9][a-z0-9-]*$/.test(slug)) fail('--slug 只能用小写字母、数字、连字符（用作目录名与包名）');
if (!/^\d{4}-\d{2}-\d{2}$/.test(args['release-date'])) fail('--release-date 需要 YYYY-MM-DD');

const targetName = args.dir || `${slug}wiki`;
const target = path.join(REPO_ROOT, targetName);
const domain = args.domain || `${slug}wiki.vercel.app`;
const steamUrl = args['steam-id']
  ? `https://store.steampowered.com/app/${args['steam-id']}/`
  : `https://${domain}`;
// 买断制、无兑换码的游戏用 --no-codes：模板里 4 处 codes 文案（首页/关于/guides
// description/metadata keyword）会原样留在新站上，而这些站的玩家搜不到 codes，
// 写着只是骗点击 —— 2026-10-30 建 Zombie Assault 站时靠人工逐处改才发现。
const hasCodes = !args['no-codes'];
const topicsPhrase = hasCodes
  ? 'codes, beginner guides, tier lists, boss strategies, and FAQs'
  : 'beginner guides, tier lists, boss strategies, and FAQs';
const genreLine =
  args['genre-line'] ||
  `${topicsPhrase}, written from official sources and labelled where a claim is only community-reported`;
const description =
  args.description ||
  `Unofficial ${args.name} wiki and guide hub — ${topicsPhrase} for ${args.name}, updated as patches land.`;
if (!args.description) {
  const len = description.length;
  if (len < 140 || len > 160) {
    console.warn(`⚠ 自动生成的 description 是 ${len} 字符（规范 140–160），用 --description 覆盖`);
  }
}

const sameDevPub = args.developer === args.publisher;
const rightsHolders = sameDevPub ? args.developer : `${args.developer} / ${args.publisher}`;
const devPubPhrase = sameDevPub
  ? `developed and published by ${args.developer}`
  : `developed by ${args.developer} and published by ${args.publisher}`;

const TOKENS = {
  '{{SITE_NAME}}': `${args.name} Wiki`,
  /* 反馈邮箱的 mailto subject 用 URL 编码后的站名（2026-11-27 加）。
     放进 href 的普通字符串里，MUST NOT 写成 JS 字符串 + encodeURIComponent：
     站名可能带撇号（Queen's Domain），模板里的单引号字符串会直接语法错误（2026-11-25 教训）。 */
  '{{SITE_NAME_URL}}': encodeURIComponent(`${args.name} Wiki`).replace(/'/g, '%27'),
  '{{GAME_NAME}}': args.name,
  '{{DOMAIN}}': domain,
  '{{DEVELOPER}}': args.developer,
  '{{PUBLISHER}}': args.publisher,
  '{{STEAM_URL}}': steamUrl,
  '{{RELEASE_DATE}}': args['release-date'],
  '{{SITE_DESCRIPTION}}': description,
  '{{GENRE_LINE}}': genreLine,
  // 自研自发的游戏（developer === publisher）直接写 "A / A"、"developed by A and published by A" 会露怯，
  // 这两个 token 按同一家公司折叠（2026-10-26 GONE Fishing 教训：模板并列式把 GONE Studios 重复成两次）。
  '{{RIGHTS_HOLDERS}}': rightsHolders,
  '{{DEV_PUB_PHRASE}}': devPubPhrase,
};

if (!fs.existsSync(TEMPLATE)) fail(`模板目录不存在: ${TEMPLATE}`);
if (fs.existsSync(target) && !args.force) fail(`目标目录已存在: ${targetName}（要覆盖加 --force）`);

if (args['dry-run']) {
  console.log(`[dry-run] 将复制 ${TEMPLATE} → ${target}`);
  console.log(`[dry-run] 域名 https://${domain}`);
  console.log(`[dry-run] Steam ${steamUrl}`);
  console.log(`[dry-run] description ${description.length} 字符`);
  process.exit(0);
}

fs.cpSync(TEMPLATE, target, {
  recursive: true,
  filter: (src) => !SKIP_DIRS.has(path.basename(src)),
});

const TEXT_EXT = new Set(['.ts', '.tsx', '.md', '.json', '.css', '.mjs', '.js']);
const leftovers = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    if (!TEXT_EXT.has(path.extname(entry.name))) continue;
    const original = fs.readFileSync(full, 'utf8');
    let next = original;
    // ⚠️ 模板里凡是放在 JS 字符串里的 token MUST 用双引号（"{{X}}"），不能用单引号。
    // 游戏名/站名可能含撇号（Queen's Domain），塞进 '...' 会生成语法错误（2026-11-25 实测，
    // queensdomainwiki 首建时 8 个文件全挂）。JSX 文本节点不受影响。
    for (const [token, value] of Object.entries(TOKENS)) {
      next = next.split(token).join(value);
    }
    if (next !== original) fs.writeFileSync(full, next);
    // `{{` 在 JSX 里是对象字面量（style={{...}}），所以只认 `{{UPPER_SNAKE}}` 形态。
    const hits = [...new Set([...next.matchAll(/\{\{[A-Z0-9_]+\}\}/g)].map((m) => m[0]))];
    if (hits.length) leftovers.push(`${path.relative(target, full)}: ${hits.join(', ')}`);
  }
}

walk(target);

// --no-codes：清掉模板里 4 处 codes 文案。模式对不上就报警（说明模板改了、这里没跟上），
// 不能让「没清干净」静默通过。
if (!hasCodes) {
  const strips = [
    ['app/about/page.tsx', '<strong>Reference:</strong> codes, item lists,', '<strong>Reference:</strong> item lists,'],
    ['app/guides/page.tsx', 'guide collection — codes, beginner guides', 'guide collection — beginner guides'],
    ['lib/metadata.ts', /\n\s*'[^'\n]* codes',(?=\n)/, ''],
  ];
  for (const [rel, from, to] of strips) {
    const file = path.join(target, rel);
    if (!fs.existsSync(file)) {
      console.warn(`⚠ --no-codes：${rel} 不存在，跳过（模板结构已变，检查脚本）`);
      continue;
    }
    const src = fs.readFileSync(file, 'utf8');
    const next = src.replace(from, to);
    if (next === src) {
      console.warn(`⚠ --no-codes：${rel} 里没找到要清掉的 codes 文案（模板变了，检查脚本）`);
      continue;
    }
    fs.writeFileSync(file, next);
  }
}

// 包名不能用占位符（npm 名只允许小写与 URL 安全字符），单独改。
const pkgPath = path.join(target, 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
pkg.name = `${slug}wiki`;
fs.writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`);

// README 换成站点自己的，模板 README 讲的是「怎么用模板」。
fs.writeFileSync(
  path.join(target, 'README.md'),
  `# ${args.name} Wiki\n\nUnofficial wiki and guide hub for **${args.name}**, ${devPubPhrase}.\n\n- Live site: https://${domain}\n- Steam: ${steamUrl}\n- Release date: ${args['release-date']}\n\n## Development\n\n\`\`\`bash\npnpm install\npnpm dev\n\`\`\`\n\nBuild:\n\n\`\`\`bash\npnpm build\n\`\`\`\n\n## Content\n\nGuides live in \`content/guides/*.md\` with YAML frontmatter. \`related\` must be a block YAML list,\nand each guide needs at least two \`sources\`, including one with \`tier: "Official"\`.\nSee \`docs/STRATEGY-内容生产.md\` for the page matrix and writing spec.\n\n## Configuration\n\n- Site metadata: \`lib/seo-config.ts\` (GA4 id empty until the property exists)\n- Ad slots: \`lib/adsterra-zones.ts\` — injected by \`scripts/adsterra-sync.mjs\`, never edited by hand\n\n## Notes\n\nUnofficial fan project, not affiliated with ${rightsHolders}.\nUnconfirmed mechanics are labelled in the guides rather than presented as fact.\n`,
);

console.log(`✓ 已生成 ${targetName}/  （域名 https://${domain}）`);

// 占位符没替换干净就先别建 GA4 —— 这种站根本不该上线，建了只会留个孤儿属性。
if (leftovers.length) {
  console.error(`\n✗ 还有未替换的占位符，上线前必须清掉：`);
  leftovers.forEach((l) => console.error(`  - ${l}`));
  process.exit(1);
}

/**
 * GA4：建属性 → 写 `lib/seo-config.ts` + `dashboard/lib/sites.ts` → 回填飞书人工表。
 *
 * 失败不阻断建站（属性可以事后补），但必须显式报出来 —— 漏建 GA4 的站
 * 前几天没有 PV 记录，而 D+30 观察闸和 D+90 止损都要用这段数据，补不回来。
 */
let ga4 = null;
if (args['no-ga4']) {
  console.log('\n⏭  按 --no-ga4 跳过 GA4（属性要人工补，别忘了）');
} else {
  const known = readGaIds()[targetName];
  const ga4Args = [
    path.join(__dirname, 'ga4-create-property.mjs'),
    ...(known
      ? ['--dir', targetName]
      : ['--name', `${args.name} Wiki`, '--dir', targetName, '--siteurl', domain]),
  ];
  console.log(`\n▶ GA4：${known ? '复用已建属性' : '新建属性'}…`);
  try {
    execFileSync(process.execPath, ga4Args, { cwd: REPO_ROOT, stdio: 'inherit' });
    ga4 = 'ok';
  } catch (err) {
    ga4 = 'failed';
    console.warn(`\n⚠ GA4 未接通（${String(err.message).split('\n')[0]}）`);
    console.warn('  站点已生成，但 seo-config.ts 里没有 measurementId —— 看板不会有点击数据。');
    console.warn(`  修好后补跑：node scripts/ga4-create-property.mjs --name "${args.name} Wiki" --dir ${targetName} --siteurl ${domain}`);
  }
}

const TODO = [
  `public/icon.png 仍是模板图 —— 换成 ${args.name} 的图标`,
  ...(hasCodes ? [] : ['本站按 --no-codes 建：已清掉 4 处 codes 文案，别再把 codes 页/关键词加回来（买断制无兑换码）']),
  ...(ga4 === 'ok'
    ? [`GA4 已自动建好（见上），检查 node scripts/check-dashboard-registry.mjs --site ${targetName}`]
    : [`GA4 没建/没落地：node scripts/ga4-create-property.mjs --name "${args.name} Wiki" --dir ${targetName} --siteurl ${domain}`]),
  'GSC / Adsterra：在飞书「站点台账(人工)」对应行填 GSC 文件与两个广告位代码（每天 20:00 自动回填+部署）',
  'content/guides/: 按页面矩阵写 5–8 页（每页 ≥1,200 词、≥2 个来源且 ≥1 官方）',
  'app/faq/page.tsx 与 app/tier-list/page.tsx 的数组仍是空的 —— 有来源后再填',
  'Vercel 建项目（rootDirectory 留空）→ scripts/deploy-wiki-site.sh <site>',
];
console.log('\n下一步（人工，按 SOP）:');
TODO.forEach((t, i) => console.log(`  ${i + 1}. ${t}`));
