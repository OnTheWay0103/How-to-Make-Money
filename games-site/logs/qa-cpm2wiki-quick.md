# QA Report — cpm2wiki — 2027-01-01（quick）

## 执行摘要
- 模式: quick（仅新增 1 篇）
- 范围: 1 站 1 篇新增 guide（`cpm2-gift-hunter-59-60-bug.md`）+ 1 张原创 SVG
- 结果: ✅ 全部通过（🔴 阻断 0，🟡 警告 0 新增）

## 审核对象
- 文件: `cpm2wiki/content/guides/cpm2-gift-hunter-59-60-bug.md`（17,241 bytes）
- 标题: "CPM 2 Gift Hunter 59/60 Bug: Why the Event Stuck"（48 字符，40–60）
- 描述: 145 字符（140–160）
- H1: 1 个 markdown `#`（线上渲染 `<h1>` = 1）；H2 9 / H3 6（4 FAQ + Related Guides + 其它）
- 首段: 57 词（40–60，直接给答案：报错原因 + 官方未确认 + 开发者回复引述）
- 正文: lint 口径 **1,453** 词（800–1,600，且 ≥1,200）；0 CJK
- 非文字元素: 原创 SVG `public/images/cpm2-gift-hunter-59-60-flow.svg`（1000×560，英文，`<title>`/`<desc>`，xmllint --noout OK，5,436 bytes，0 CJK，Chrome headless getBBox 逐 text 量测 31 个 text，修正 6 处 descender 贴底后 0 处溢出/贴边）+ 2 张数据表（表 1「Claim/Status/Evidence」头 + 7 数据行 = 8 `<tr>`；表 2「Hidden gift boxes vs Christmas Gift Hunter」头 + 5 数据行 = 6 `<tr>`；合计 14 `<tr>`）；无竞品截图、无 AI 假游戏画面
- `related`: 块状数组 5 个 slug（`cpm2-mods-version-guide` / `cpm2-maps-locations-guide` / `cpm2-coins-money-guide` / `cpm2-faq` / `cpm2-beginner-guide`），均确认存在
- `sources`: Official ×3、Community ×7（含 1 条社区评测汇总）、Editorial ×1 = 11 条

## Phase 2 — 内容审查

### 2.1 虚构检测
正文 18 条双引号片段对 2027-01-01 抓取原件（Steam 讨论帖 HTML、Steam News JSON、Steam store HTML、评测页 HTML）逐条检索：**18/18 FOUND**。无编造玩家 ID / 开发者名（页面只保留讨论帖公开标题与引文，未点任何 Steam 用户名；`@imabetex` 是帖子原文里玩家给出的 Discord 用户名，页面按原样引述并标明「player's quotation」）。

| 断言 | 判定 | 依据 |
|---|---|---|
| 「Who else is stuck at 59 out of 60 gifts?」帖存在、9 回复、12-18 发帖 | ✅ 原文命中 | `discussions/0/591824008843035669/`（title + `data-timestamp`） |
| "i have the same problem but im stuck at 58/60. I think its a bug." | ✅ 逐字命中 | 同上帖子回复（12-19） |
| "I'm seeing FLOODS of comments on social media … getting 59/60" | ✅ 逐字命中 | 同上 |
| "I've collected 59 out of 60 Christmas gifts …" 整段 | ✅ 逐字命中 | `discussions/0/591824970797178250/` OP |
| "Bug happens when player loads into map and quickly grabs gift infront of them …" | ✅ 逐字命中 | `discussions/0/591824446489130174/` OP |
| "i get 60 without any problem" / "I have all 60 and my Car" / "took me 6-7 hrs…" | ✅ 逐字命中 | 同 2 帖回复 |
| Discord 引述 "Guys. As we see hundreds of thousands of players already claimed it, so there's no any issue with event" | ✅ 引用原文命中；页面明确标注「player's quotation, not published on Steam」 | `discussions/0/591824270285478749/` OP（12-21） |
| "The only persons who are able to get 60/60 … T3 or fiber optic internet." | ✅ 逐字命中 | `discussions/0/591824446489162899/` OP |
| Winter Update 15 Dec 2026 的 Snow Chase 原文句 | ✅ 逐字命中 | Steam News API `appid=4252340`（10 条，12-21 最新） |
| 官方公告未提 59/60 / Gift Hunter / Christmas | ✅ 全量 10 条公告检索 0 命中（`gift hunter`、`59/60`、`christmas` 均 False） | Steam News JSON |
| Recent Reviews: Mostly Positive (1,267) / 77% | ✅ 商店页原样 | `store.steampowered.com/app/4252340`（01-01 抓取） |
| 奖励是 Ford Focus | ✅ 社区帖原文（"for the Ford Focus"、"claim my Ford Focus reward"）——页面标 **[Unconfirmed]** / community-reported | 讨论帖 |
| 「7 个 Steam 帖」 | ✅ 实际抓到 7 个独立帖（6 个 59/60 类 + 1 个 60/60 CLAIM 按钮） | 保存的 `t_*.html` |

### 2.2 模板残留
- `check-site-residue.mjs cpm2wiki` → ✓ 无模板残留（exit 0）
- 新 md / SVG 0 CJK；无 TODO/FIXME/lorem；无 Hugo shortcode；无他站游戏名/域名
- `related` 块状数组（非内联），`lint-guides.mjs --changed` exit 0
- 正文站内链接 3 处（`cpm2-maps-locations-guide`、`cpm2-coins-money-guide`、`cpm2-mods-version-guide`，均存在）

### 2.3 内部一致性
- 与 `cpm2-maps-locations-guide` 的「88 hidden gift boxes（9 月 2 日更新）」区分清楚（表 2 + 正文），不混用；
- 与 `cpm2-mods-version-guide` 的更新史不冲突（页面只引 12-15 / 12-21 两条官方公告，均可在 News API 查到）；
- 未改任何存量页，未改 `lib/`、`app/`、`components/`。

### 2.4 诚实标注
- 59/60 原因标「player-reported, not confirmed on Steam」；官方公告缺失写「does not mention」；奖励写 community-reported / **[Unconfirmed]**；官方公告转述标 Official；
- 为避免「开发者说没问题」被误读成定论，页面同时保留"60/60 正常玩家"的反证（"i get 60 without any problem" 等）；
- 未写「已修复」，未编造修复日期 / 活动结束日期（写明「No official end date found in Steam notes」）。

## Phase 3 — 基建健康检查

| 检查 | 结果 |
|---|---|
| Lint | ✅ `node scripts/lint-guides.mjs cpm2wiki --changed` → exit 0（2 篇：新页 + 已提交的 cpm2-faq），0 ERROR / 0 WARN |
| Residue | ✅ `node scripts/check-site-residue.mjs cpm2wiki` → exit 0 |
| Build | ✅ `cd cpm2wiki && pnpm build` → exit 0，22 个静态页，含 `/guides/cpm2-gift-hunter-59-60-bug` |
| 本地渲染 | ✅ `.next/server/app/guides/cpm2-gift-hunter-59-60-bug.html`：H1=1 / H2=9 / H3=6 / table=2 / tr=14 / SVG 引用 2 / `id="container-"`=1 / canonical 自指 / sitemap 17 条 `<loc>` 含新 slug |
| SEO 合规（本地） | ✅ `node scripts/seo-check.mjs --site cpm2wiki` → exit 0，ERROR 0 / WARN 1（存量 S-CANONICAL-STATIC） |
| 部署 | ✅ `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh cpm2wiki` → exit 0，`cpm2wiki-nyf0q8qe9-zhaoq0103s-projects.vercel.app`（第 2 次；第 1 次 `cpm2wiki-bimu7esi4-…` 因 SVG 6 处 descender 贴底重部署）；`logs/deploy-log.jsonl` 2027-01-01T04:13:08+0800 `status:"ok"`（`vercel inspect` 三次取不到 alias，按内容级验证补证） |
| 线上新页 | ✅ `dig @1.1.1.1` 得 64.29.17.3 / 216.198.79.3，两 IP `curl --resolve` 均 HTTP 200（75,485 bytes）；H1=1；H2=9；H3=6；table=2；`<tr>`=14；SVG 引用 2；`id="container-"`=1；`<link rel="canonical">` 自指；description 145 字符；title 48 字符 |
| 线上 SVG | ✅ `/images/cpm2-gift-hunter-59-60-flow.svg` → HTTP 200，`image/svg+xml`，5,436 bytes，与本地 v2 diff 一致（两 IP 均 200） |
| sitemap | ✅ 生产域 `/sitemap.xml` → HTTP 200，2,682 bytes，17 条 `<loc>`，含 `/guides/cpm2-gift-hunter-59-60-bug` |
| `/guides` 列表 | ✅ `/guides` HTTP 200（5,220 bytes），含新页；`ItemList` JSON-LD 第 1 项即新页 |
| 首页 | ✅ `/` HTTP 200 |
| seo-check（线上） | ✅ `node scripts/seo-check.mjs --site cpm2wiki --live --report logs/seo-fix-cpm2wiki.md` → **exit 0**，ERROR 0 / WARN 9（9 条全部存量：S-CANONICAL-STATIC×1、L-CANONICAL×4、L-TITLE-LEN×3、L-DESC-LEN×1；新页 0 条 ERROR / 0 条 WARN）；无结构层 ERROR；报告头日期为脚本 UTC 输出 `2026-12-31` |
| 广告位（线上） | ✅ `node scripts/check-ad-slots.mjs cpm2wiki --live` → exit 0（共 1 站，通过 1，失败 0）；逐页复核：`/`、`/guides`、`/faq`、`/tier-list`、`/about`、`/contact`、`/privacy`、`/terms` 各 1 个 `id="container-"`，攻略页 `/guides/cpm2-gift-hunter-59-60-bug`、`/guides/cpm2-coins-money-guide` 各恰好 1 个 |
| SVG 文本溢出量测 | Chrome headless getBBox 逐 text 量测（31 个 text） | ✅ 初测 6 处 descender 贴方框底边 → 调 y 后复测 BAD=0 |
| 引文核对 | 本地原件逐条检索 | ✅ 18/18 FOUND |

## 阻断项
无。

## 警告项
无新增。存量 WARN（静态页 canonical、首页/guides title 长度、beginner-guide title 67 字符、guides description 125 字符）按 2026-10-29 决定暂不处理，非本页引入。

## 结论
✅ PASS — 0 🔴，可提交（由主 Agent 统一 commit）。
