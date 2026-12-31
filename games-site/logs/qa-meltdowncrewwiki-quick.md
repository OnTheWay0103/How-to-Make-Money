# QA Report — 2027-01-01 — meltdowncrewwiki（新建，build-meltdowncrewwiki-2027-01-01-0400）

> 模式：**quick**（本轮新建 8 篇 guide + `/faq` + `/tier-list` + 基建）。执行范围：residue 扫描 + 编造检查（8/8 篇对照官方与社区来源）+ 格式/字数/矩阵覆盖/基建。

## 执行摘要

- **结论：PASS with warnings**（附人工待办；0 🔴 阻断；广告位 zone 未配置为预期人工待办 + dashboard 线上未生效 + 图标）
- 范围：1 站 `meltdowncrewwiki`（Meltdown Crew，appid 4824220，Duhndal，2026-12-10 发售，$7.99，Action / Simulation / Strategy，Windows，13 语言，Very Positive 85% of 584），8 篇 guide + 2 路由页（`/faq`、`/tier-list`）。
- 事实基准：`keyword-results/meltdowncrew-sources.md`（O1–O5 官方、C1–C4 社区，抓取 2027-01-01）+ 本轮现抓 Steam appdetails（4824220，cc=us）/ 商店页 HTML / News API（8 条，`steam_community_announcements` 全为 Duhndal 官方，2026-06-17 → 2026-12-15）/ 讨论区（162 active topics，读 5 帖全文）/ 英文评测 top 页 10 条全文 / 全局成就 API（8 个）/ `GetNumberOfCurrentPlayers`（378）/ DLC 4857280 + 5696190 appdetails / 官网 meltdowncrew.com。
- 任务编号：build-meltdowncrewwiki-2027-01-01-0400（daily-scan 2027-01-01 04:00 队列；C 池 D+21；评测 584；独立词 77 / 攻略型 36；SERP 复核 P_eff 1.5<3，`logs/serp-verdicts.json`）

## 1. Residue Scan

| 站点 | 攻略数 | 模板残留 | 状态 |
|---|---:|---|---|
| meltdowncrewwiki | 8 | `check-site-residue.mjs meltdowncrewwiki` exit 0：无 `{{UPPER_SNAKE}}` 占位符、无模板源站身份、无他站游戏名/域名 | ✅ Clean |

补充：`grep "ca-pub"` 0 命中（线上首页 0 命中）；`lib/seo-config.ts` → `googleAnalyticsId: 'G-0QD767LDHW'`（new-site.mjs 自动建，propertyId 572131075，真 G- id）；`app/layout.tsx` 挂 `GoogleAnalytics` + `PageAdBanner` + `ADSTERRA_ZONES.global`（zones 文件为空，待人工填）；`app/page.tsx` 首页 FAQ_ITEMS 6 条；`app/faq/page.tsx` 12 条本站问答；`app/tier-list/page.tsx` 已填 4 层 PRIORITY_TIERS（S/A/B/C，编辑优先级）+ How to Read + 7 条 SOURCES + Update Log（非空占位）；`lib/schema.ts` videoGameSchema = Meltdown Crew / Duhndal / 2026-12-10 / genre Video Game（模板默认）/ platform Steam, PC。`--no-codes` 已清 `app/about/page.tsx` 与 `app/guides/page.tsx` 的 codes/boss 措辞；`lib/metadata.ts` 因模板变了未自动命中 → 手工删 `Meltdown Crew codes` + 改 `walkthrough`→`how to play`、`boss guide`→`door code`；`components/Header.tsx` 导航为 `Upgrade Priority`（模板变体）。

## 2. 内容量与写作规格

| # | slug | 页型 | 词数 | title 字符 | desc 字符 | 首段词 | H1 | 内链 | sources(Official/总) | 表格数(最大行) |
|---|---|---|---:|---:|---:|---:|---:|---:|---|---:|
| 1 | meltdown-crew-beginner-guide | beginner | 1,458 | 60 | 153 | 51 | 1 | 7 | 3/5 | 2 (8) |
| 2 | meltdown-crew-cooling-and-turbine | boss-or-mechanic | 1,424 | 58 | 150 | 52 | 1 | 3 | 3/5 | 2 (6) |
| 3 | meltdown-crew-fuel-rods | boss-or-mechanic | 1,289 | 60 | 155 | 53 | 1 | 2 | 3/6 | 2 (6) |
| 4 | meltdown-crew-upgrades | boss-or-mechanic | 1,364 | 55 | 149 | 50 | 1 | 3 | 3/5 | 4 (12) |
| 5 | meltdown-crew-coop-and-multiplayer | faq | 1,214 | 52 | 155 | 46 | 1 | 3 | 3/5 | 3 (6) |
| 6 | meltdown-crew-release-date-price-and-platforms | faq | 1,301 | 57 | 160 | 51 | 1 | 3 | 4/5 | 5 (10) |
| 7 | meltdown-crew-door-codes | boss-or-mechanic | 1,481 | 48 | 154 | 45 | 1 | 4 | 3/4 | 2 (6) |
| 8 | meltdown-crew-patch-notes-and-roadmap | boss-or-mechanic | 1,245 | 52 | 154 | 56 | 1 | 4 | 3/4 | 4 (8) |

- 合计 **10,776 词**（lint 同口径；≥8,000）；单篇 1,214–1,481（全部 ≥1,200）；title 48–60、description 149–160；H1=1（正文 markdown H1 1 条 + 页面模板 H1 1 个 → 线上 `<h1>` = 1，已在 16 个 HTML 路由核验）；首段 45–56 词（40–60）；`related` 全部块状数组、指向存在 slug。
- 页型覆盖：beginner×1 + boss-or-mechanic×4（cooling / fuel-rods / upgrades / patch-notes）+ faq×2（coop / release）+ 1 篇 in-game puzzle（door-codes）+ `/faq` 路由 + `/tier-list` 路由。**无促销 codes 页**（买断制 $7.99，官方无兑换码）→ `--no-codes` 建站；词表 20 个 code 词是游戏内门禁 keypad，合并一页 `meltdown-crew-door-codes`（不印答案）。
- 非文字元素：每篇 2–4 张数据表、每篇含 ≥5 行表（满足 ≥1 个非文字元素）；未使用竞品截图或 AI 生成假游戏画面，未放 SVG（与 defilade 同口径选结构化数据表）。
- 矩阵覆盖：`node scripts/keyword-coverage.mjs --slug meltdowncrew --check` exit 0，P0 8/8 = 100%；P1 0/3（demo-guide / achievements / fixes-and-bugs，D+30 前按数据补）。
- lint：`node scripts/lint-guides.mjs meltdowncrewwiki` → exit 0，全部通过（0 ERROR / 0 WARN）。`--changed` 因目录 untracked 计 0 篇，全站口径 8/8 通过。
- 静态检查（build skill 口径）：8/8 title/description 长度、H1=1、related 块状 — 通过（title/desc 无重复）。
- seo-check 本地：exit 0（ERROR 0 / WARN 1 = S-CANONICAL-STATIC 已知缺口，按 2026-10-29 决定暂不处理）。
- seo-check --live：exit 0（ERROR 0 / WARN 11：L-TITLE-LEN×5、L-CANONICAL×4、S-CANONICAL-STATIC×1、L-DESC-LEN×1 —— 均属 canonical / 长度暂不处理项）。

## 3. 编造检测（8/8 全量核对）

本轮现抓：appdetails（`4824220` cc=us）→ Duhndal / Dec 10, 2026 / price 799→799（无折扣）/ windows true、mac+linux false / 13 languages（English* + fr/it/de/es-ES/cs/pl/pt-BR/ru/tr/da/zh-CN/zh-TW）/ Action, Simulation, Strategy / categories Single-player, Multi-player, Co-op, Online Co-op, Steam Achievements, Camera Comfort, Custom Volume Controls, Adjustable Difficulty, Playable without Timed Input, Stereo Sound, Surround Sound, Steam Cloud, Family Sharing / dlc 4857280 = Meltdown Crew Playtest（Jul 23 2026，game，无价）、5696190 = Meltdown Crew - Supporter Pack（Dec 10 2026，$2.99）/ achievements.total 8（1 隐藏 What's in here?）/ recommendations.total 584 / 12 screenshots、1 movie / pc_requirements（Win 10/11 64-bit；min i3-4130/FX-6300, 8GB, GTX 750 Ti/R7 260X, DX11, 1GB；rec i5-8400/Ryzen 5 2600, 16GB, GTX 1660/RX 590, 加 Microphone 备注）；商店页 HTML「Very Positive」「85% of the 584 user reviews」、`summary_num_positive_reviews 499` / `summary_num_reviews 584`；News API 8 条（全部 Duhndal 官方）；讨论区 162 active topics + 5 帖全文；英文评测 top 10 全文；全局成就 8 项百分比；GetNumberOfCurrentPlayers 378。

| 文件 | 抽查对象（游戏特有名词/数字） | 对照源 | 结果 |
|---|---|---|---|
| beginner-guide.md | 1–6 人；"You and up to 5 friends"；$7.99；Dec 10 2026；Windows；30 天 [Community]；shift ordeals start on first fuel rod [Community]；vent coolant pump pressure；Phones no longer hidden in singleplayer；time to insert rods in singleplayer；Freeplay Starting Money / Endless Shift / 关故事与成就；Mercury 7,500→3,000；radio 1,000→500；85% of 584；Q emote | O1, O2, C1, C2 | ✅ 一致；30 天 / 第一根棒开始 标 [Community] |
| cooling-and-turbine.md | "cooling needs to be adjusted, fuel rods need to be replaced and thrown out, power will cut off and fuses will blow"；Enable/Disable Turbine；"power would sell at an incorrect price when ending a shift"；"reactor not loading after losing in Meltdown Mode"；"Battery Room Access"；"Selling large amounts of power no longer crashes the market price"；in-room indicator；next core alarm；elevator 不存在于官方 [Unconfirmed] | O1, O2, C1, C2 | ✅ 一致；elevator 与 "drain" 命名已标 [Unconfirmed] |
| fuel-rods.md | "fuel rods are fragile, bump into a doorway or a coworker too hard"；Mercury floppy disk 7,500→3,000；Bohrium rod disk extra disk 修复；Mercury and Xenon infused fuel rods lifetime 增加；fuel rod demand removed in Freeplay；rods still being ejected 后重插 修复；Hydrogen 仅玩家提及 [Unconfirmed] | O1, O2, C2, C3, C1 | ✅ 一致；无寿命数值表 |
| upgrades.md | 3 个采购限制选项原文；Mercury disk / radio / Bohrium；Battery capacity、Compactor、Geiger counter 标 [Community]；"you'll never be able to afford them" vs "infinite money and nothing to buy"；Freeplay 全解锁但仍需购买；无 Workshop | O1, O2, C1, C2 | ✅ 一致；优先级表标编辑判断 |
| coop-and-multiplayer.md | up to 6；invite code（Dec 14）；"without having to add each other as friends"；purchase restrictions；proximity voice + landline phones；voice fix；invisible items for clients；PS5/cross-play [Unconfirmed]；no mod（more players mod 无官方） | O1, O2, C1, C2 | ✅ 一致；无跨平台声明 |
| release-date-price-and-platforms.md | Dec 10 2026；$7.99；Supporter Pack $2.99；Windows only；13 语言；zh-cn/zh-tw Dec 12；200,000 wishlists Dec 8；379/378 online；Next Fest Oct 19–26；Playtest appid 4857280 Jul 23；Steam Deck [Unconfirmed]；demo 仍在吗 [Unconfirmed]；成就 8 | O1, O2, O4, O5, C1 | ✅ 一致；demo 现状与峰值人数标 [Unconfirmed] |
| door-codes.md | secret door achievement 仅 host 得（Dec 14 修复）；"What's in here?" hidden，15.0%；"Door code (for lazy)" / "Code" 社区指南标题；invite code ≠ door code；不印答案 | O2, O5, C3 | ✅ 一致；bunker/vault/lobby/room 等门名 [Unconfirmed] |
| patch-notes-and-roadmap.md | 8 条公告日期与标题（06-17 → 12-15）；Dec 15 Cart & Door 3 条；Dec 14 Freeplay 全部选项 + 3 采购限制 + 8 条修复；Dec 12 中文本地化；Dec 11 价格与修复逐条；launch "our work is not done yet"；无 roadmap 日期 [Unconfirmed] | O2, C1 | ✅ 一致；roadmap 未公布 |

- **诚实标注**：[Unconfirmed] 多处（30 天 shift 总数、fuel rod 寿命/功率数值、Hydrogen 类型、升级价格表、键位、Steam Deck、PS5/Xbox/cross-play、demo 是否仍可下、max 在线峰值、elevator、除 secret door 外的门名、roadmap）；[Community] 标出玩家说法（solo Shift 10、30 days、Geiger counter、battery capacity/compactor、3 人组队、PS5 猜测）。
- **QA 自查修正（写作过程）**：① "Sell the power you made" 改为「在 shift 结束前卖」（按社区 routine，原句过度断言）；② Freeplay 多人用途标 [Unconfirmed]；③ 删除 "11 single-player changes" 计数（无法核实）；④ 矩阵 8 行对齐（去掉 switch-and-controls，其词并入 patch-notes 行，P0 100%）。
- **内部一致性**：Duhndal、2026-12-10、$7.99、Windows、13 languages、Very Positive 85% of 584、378 online、8 条公告、Mercury 7,500→3,000、radio 1,000→500、Freeplay 2026-12-14 全站一致。
- **竞品复制检查**：本轮未抓取任何竞对攻略站（meltdowncrew.wiki / meltdowncrew.rest 仅出现在 SERP 复核记录中，未访问）；全部来自官方源 + Steam 评测/讨论/指南（标 Community）。

## 4. 基建检查

| 检查 | 命令 | 结果 |
|---|---|---|
| lint | `node scripts/lint-guides.mjs meltdowncrewwiki` | exit 0：0 ERROR / 0 WARN（8 篇） |
| residue | `node scripts/check-site-residue.mjs meltdowncrewwiki` | exit 0：无模板残留 |
| seo-check 本地 | `node scripts/seo-check.mjs --site meltdowncrewwiki` | exit 0：ERROR 0 / WARN 1（S-CANONICAL-STATIC） |
| build | `cd meltdowncrewwiki && pnpm install && pnpm build` | exit 0：✓ Compiled successfully；21/21 静态页 |
| 静态 HTML | `.next/server/app/**/*.html` | 16 个 HTML 路由 H1=1；GA4 `G-0QD767LDHW` 在位；sitemap 16 loc |
| deploy | `NODE_OPTIONS=… ./deploy-wiki-site.sh meltdowncrewwiki` | exit 0；deploy-log 追加 status ok 04:44；`vercel inspect` 确认 alias → 本次部署（`meltdowncrewwiki-7h134jred-…`，Ready） |
| 线上验证 | `curl --resolve meltdowncrewwiki.vercel.app:443:64.29.17.67` | `/`、`/guides`、`/faq`、`/tier-list`、`/about`、`/contact`、`/privacy`、`/terms`、8 篇 guide、`/sitemap.xml`（16 loc）、`/robots.txt`、`/icon.png`、`/google12f8715471cef7b7.html` 全 200；未知路径 404；攻略页 H1=1、canonical 指向自身；线上内容级检查命中 |
| seo-check --live | `node scripts/seo-check.mjs --site meltdowncrewwiki --live --report logs/seo-fix-meltdowncrewwiki.md` | exit 0：ERROR 0 / WARN 11（L-TITLE-LEN×5、L-CANONICAL×4、S-CANONICAL-STATIC×1、L-DESC-LEN×1 —— 暂不处理项） |
| 广告位 | `node scripts/check-ad-slots.mjs meltdowncrewwiki [--live]` | exit 1 ⚠️ 预期：`zone global/SocialBar 无广告 ID`、`zone guide/NativeBanner 无广告 ID`（人工待办：飞书「站点台账(人工)」填两列）；layout/PageAdBanner/GuideLayout 挂载已核对 |
| 看板注册 | `node scripts/check-dashboard-registry.mjs --site meltdowncrewwiki` | exit 0：✓ 已在 dashboard 注册 |
| 新站体检 | `node scripts/check-new-sites.mjs` | meltdowncrewwiki：GA4 有 / 广告位 缺 / 看板 有 / 看板线上 未生效 / GSC 有 / SEO 0；⚠️ 广告位缺 + 看板线上未生效（需重新部署 dashboard） |
| STATS | `node scripts/update-stats.mjs` | exit 0：133 站点 / 1890 攻略；meltdowncrewwiki 第 133 行 |
| build-history | `logs/build-history.json` | 追加 Meltdown Crew 记录（guidesAdded 8, words 12001, deployed true, ga4 G-0QD767LDHW） |

## 5. 待人工 / 后续

1. **广告位（人工）**：飞书「站点台账(人工)2027-01」填 `meltdowncrewwiki` 的两个广告位代码（global + guide），20:00 sync-ledger-manual 回填并部署；MUST NOT 手改 `lib/adsterra-zones.ts`。
2. **GSC**：模板验证文件 `public/google12f8715471cef7b7.html` 在线 200；GSC 账号（zhaoq8278@gmail.com，profile 7）需建属性并验证，随后 `gsc-submit-sitemaps.mjs` 自动提交。
3. **Dashboard 线上生效**：`dashboard/lib/sites.ts` 已本地注册（new-site 写入）；线上 dashboard 尚未重新部署 → 需重新部署 dashboard 复验。
4. **public/icon.png** 仍是模板图标（换成 Meltdown Crew 图标）。
5. **P1 候选未建**：demo-guide、achievements、fixes-and-bugs（D+30 前按数据补）。
6. 本轮未跑 git commit / push（主 Agent 统一提交）。
