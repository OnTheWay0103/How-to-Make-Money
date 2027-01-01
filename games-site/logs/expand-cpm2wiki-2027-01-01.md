# 扩充记录 — cpm2wiki（2027-01-01 反馈驱动轮）

> 任务编号：expand-cpm2wiki-2027-01-01
> 站点：`cpm2wiki`（CPM 2 / Car Parking Multiplayer 2；host: cpm2wiki.vercel.app，Steam appid 4252340）
> 结果：built（新增 1 页；站点 9 → 10 篇）
> 前置：`node scripts/expansion-targets.mjs --verify cpm2wiki` → `✅ cpm2wiki 在本轮可扩清单内：PV30=1029 状态=加码`（exit 0）

## 1. 选题依据（反馈驱动）

2027-01-01 抓取：Steam 社区讨论区 `app/4252340/discussions/` 列表与搜索（`search/?q=pink`、`pink+lada`）；Steam News（appid 4252340，10 条公告，最新 12-21 macOS 更新）；Steam store appdetails；App Store 评论（iTunes customer review feed，id 6514315118）；WebSearch 2 次仅用于找线索、不作来源。

**所选问题**：**「CPM 2 里为什么别人看我开到的是粉红拉达（Pink Lada），能不能修？」**

- **具体**：一个玩家能直接问的问题——我屏幕上车正常，为什么别人看到的是粉红拉达？能恢复吗？是不是被封了？
- **未被覆盖**：站内 9 篇 grep `pink` / `lada` / `anti-cheat` / `blacklist` / `dupe`（除 cars guide 的 duplicating 一节外）0 命中；`cpm2-mods-version-guide` 只泛泛提「ban risk」，没有 pink Lada 这一症状的专门页。
- **社区密度**：10 月 8 日起至 12 月 31 日，Steam 讨论区至少 **12 个**独立帖提到 pink Lada（`discussions/search/?q=pink` 返回 10 个去重帖，另有多帖正文提及）。典型：430 小时玩家帖（12-31）、付费 Tesla 帖（12-20）、Modded Accounts 帖（12-08）、"car problem" 帖（10-27）等。
- **官方源**：3 条 Official（12-15 Winter Update 的「strengthened anti-cheat protections」一句、11-10 crossplay 更新、Steam store page），且**官方公告全文未出现 pink / Lada / dupe / blacklist** —— 有清晰的「官方未说明」结论。
- **跨平台旁证**：一条 Steam 帖显示「空服 + 零星粉红拉达」可能只是 PC/移动端跨平台分裂，不是封号 —— 这是本页「It may not be a blacklist」一节来源。

**为什么选它**：
- 本次为 feedback-driven 轮，按 01/02 号 Profile / STRATEGY 走玩家反馈路径。
- GSC 缺口报告（`keyword-results/cpm2-gsc-gaps.md`，12-30 生成）无 pink lada 词条，不做冲突。
- 「Pink Lada」跨 10 月到 12 月持续出现、横跨付费车/交易/账号多个场景、有官方 anti-cheat 一句话做锚，是当前社区里最高频且最具体的未覆盖问题。

**查重**（站内 9 篇全量 grep，新页加入前）：
- 现有 9 篇无 `pink` / `lada` 命中（`cpm2-cars-buy-sell-guide` 的 "Duplicating cars" 讲的是「有没有官方 dup 功能」，没提粉红拉达这一可见症状）。
- 无任何页回答「车显示成粉红拉达时怎么办 / 是不是被封」。
- 新页回链 3 个落点（cars / mods-version / coins），related 5 个。

## 2. 新页规格

- 文件：`cpm2wiki/content/guides/cpm2-pink-lada-car-flag-guide.md`
- title（59 字符）：`CPM 2 Pink Lada Car: Why Players See It and Can It Be Fixed`
- description（143 字符）：`Why your CPM 2 car shows as a pink Lada to other players, what the reported anti-cheat flag means, and what players say you should do about it.`
- 字数：lint 口径 **1,599** 词（800–1,600；≤1,600）；首段 **59** 词（40–60）。
- H1：正文 1 个 markdown `#`；线上渲染 H1 = 1；H2 8 / H3 4；1 张 6 行数据表（1 header + 5 数据行 = 7 `<tr>`）。
- 非文字元素：原创 SVG `public/images/cpm2-pink-lada-flag-flow.svg`（1000×600，英文，含 `<title>`/`<desc>`，0 CJK，xmllint --noout OK，Chrome headless getBBox 量测 27 个 text 无溢出）+ 表格（6 列 + 表头，Official confirmation 列均写 None found on Steam）。
- related（块状数组，5 个均存在）：`cpm2-cars-buy-sell-guide` / `cpm2-mods-version-guide` / `cpm2-coins-money-guide` / `cpm2-faq` / `cpm2-beginner-guide`
- 正文站内链接：3 处（cars / mods-version / coins guide，均存在）
- 未改任何既有页；未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts` / `dashboard/lib/sites.ts`

## 3. 来源清单（frontmatter `sources` 13 条 = Official 3 + Community 9 + Editorial 1）

- **Official ×3**：Steam 公告 Winter Update 2026-12-15（含 "strengthened anti-cheat protections" / "fixed a free-fuel exploit"）；Steam 公告 2026-11-10 crossplay；Steam store page appdetails（2027-01-01 抓取）。
- **Community ×9**：Steam 讨论 7 帖（`591825253377860430`、`591824270285369797`、`568179071588261191`、`591817569256788299` 等 3 个早帖、`591824723217968898`、`591824970797023839`、`591824008843047174`）+ App Store 评论（J1ocks，2026-08-18）+ Steam 讨论 free money 帖（`591824970797218267`）。
- **Editorial ×1**：对比表、SVG、FAQ 综合。
- **引文核对**：本地抓取原件（讨论帖 HTML、Steam News JSON、appdetails）逐条检索 —— 正文双引号片段核对，只留 1 处因源文用弯撇号而写作直撇号（语义一致）；官方公告全文检索 pink / Lada / dupe / blacklist 均 0 命中。
- 未点名任何玩家用户名；所有引文按原样（含拼写错误）。
- 主要来源 URL（前 3）：
  - https://store.steampowered.com/news/app/4252340
  - https://steamcommunity.com/app/4252340/discussions/0/591825253377860430/
  - https://steamcommunity.com/app/4252340/discussions/0/591824270285369797/

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 前置 verify | `node scripts/expansion-targets.mjs --verify cpm2wiki` | ✅ exit 0，`PV30=1029 状态=加码` |
| lint | `node scripts/lint-guides.mjs cpm2wiki` | ✅ exit 0，0 ERROR / 0 WARN（10 篇全过） |
| 模板残留 | `node scripts/check-site-residue.mjs cpm2wiki` | ✅ `✓ cpm2wiki 无模板残留` |
| 本地 build | `cd cpm2wiki && pnpm install && pnpm build` | ✅ exit 0，23 个静态页，含 `/guides/cpm2-pink-lada-car-flag-guide` |
| 本地渲染 | `.next/server/app/guides/cpm2-pink-lada-car-flag-guide.html` | ✅ H1=1、table=1、tr=7、SVG 引用 2、`container-` 2、canonical 自指、sitemap 18 条 `<loc>` 含新 slug |
| 本地 seo-check | `node scripts/seo-check.mjs --site cpm2wiki --report logs/seo-fix-cpm2wiki.md` | ✅ exit 0，ERROR 0 / WARN 1（存量 S-CANONICAL-STATIC） |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh cpm2wiki` | ✅ exit 0，`cpm2wiki-47dhbun62-zhaoq0103s-projects.vercel.app`；`logs/deploy-log.jsonl` 2027-01-01T21:11:35+0800 `status:"ok"`（`vercel inspect` 三次取不到 alias，按内容级验证补证） |
| 线上验证（新页） | `dig +short @1.1.1.1 cpm2wiki.vercel.app`（216.198.79.131 / 64.29.17.131）+ `curl --resolve` | ✅ 两个 IP 均 HTTP 200（77,648 bytes）；title = 59 字符；description 143 字符；H1=1；table=1；`<tr>`=7；SVG 引用 2；`container-` 2；canonical 自指；正文含 `falsely flagging my clean account`、`Nerfed the Fr9, ONE,Nutrino`、`Full cross-platform support between PC and mobile devices` |
| 线上验证（SVG） | `/images/cpm2-pink-lada-flag-flow.svg` | ✅ HTTP 200，`image/svg+xml`，5,138 bytes，与本地 diff 一致 |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，2,872 bytes，18 条 `<loc>`，含 `/guides/cpm2-pink-lada-car-flag-guide` |
| `/guides` 列表 | 生产域 `/guides` | ✅ HTTP 200，含新页 |
| 首页 | 生产域 `/` | ✅ HTTP 200 |
| seo-check（线上） | `node scripts/seo-check.mjs --site cpm2wiki --live --report logs/seo-fix-cpm2wiki.md` | ✅ **exit 0**，ERROR 0 / WARN 9（全部为存量：S-CANONICAL-STATIC×1、L-CANONICAL×4、L-TITLE-LEN×3、L-DESC-LEN×1） |
| 广告位（线上） | `node scripts/check-ad-slots.mjs cpm2wiki --live` | ✅ exit 0，`共 1 站，通过 1，失败 0` |
| SVG 文本溢出量测 | Chrome headless getBBox 逐 text 量测（27 个 text） | ✅ BAD=0 |
| 引文核对 | 本地原件逐条检索 | ✅ 全部命中（1 处弯撇号如实转直撇号） |

## 5. QA（quick，仅新页）

- **虚构检测**：本页用到的所有具名实体与引文 —— 12 个 Steam 帖标题/片段、Steam 公告原文（strengthened anti-cheat protections / fixed a free-fuel exploit / Full cross-platform support… / All players now play on shared servers.）、App Store 评论原句、`Nerfed the Fr9, ONE,Nutrino and CIPA engines` —— 均在 2027-01-01 抓取原件中逐条命中。无编造日期/数值；「官方没说」有全量公告检索依据。无 🔴。
- **一致性**：与 `cpm2-faq` 的 crossplay 10 Nov 2026 一致；与 `cpm2-cars-buy-sell-guide` 的 160-car / duplicating 口径不冲突；不与 `cpm2-mods-version-guide` 的 ban risk 段落重复展开（仅回链）。
- **诚实标注**：「player-reported」「not confirmed on Steam」「None found on Steam」「community advice」「no confirmed fix」写进正文与表格。全页 0 个汉字。
- **模板残留**：`check-site-residue` exit 0；无 TODO/FIXME/TBD；related 为块状数组。
- **结论：PASS**

## 6. 备注

- **未 git commit / push** —— 按要求 commit（`feat(expand): cpm2wiki +1 cpm2-pink-lada-car-flag-guide (feedback-driven)`）后本次任务收尾；未 push。
- 新增文件：`cpm2wiki/content/guides/cpm2-pink-lada-car-flag-guide.md`（新）、`cpm2wiki/public/images/cpm2-pink-lada-flag-flow.svg`（新）、`logs/expand-cpm2wiki-2027-01-01.md`（本文件）；工具顺带改动 `logs/deploy-log.jsonl`（追加 1 行 `status:"ok"`）、`logs/seo-fix-cpm2wiki.md`（`--report` 重写，ERROR 0 / WARN 9）。
- 未触碰：其他站点、`lib/`、`app/`、`components/`、既有攻略页。
- 抓取原件在 `/tmp/`（仓库外，未删）。
