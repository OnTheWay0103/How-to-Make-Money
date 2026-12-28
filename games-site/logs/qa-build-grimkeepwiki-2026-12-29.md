# QA Report — 2026-12-29 — grimkeepwiki（新建，BUILD-2026-12-29-grimkeepwiki）

> 模式：**quick**（本轮新建 8 篇 guide + `/faq` + `/tier-list` + 基建）。执行范围：residue 扫描 + 编造检查（8/8 篇对照官方与社区来源）+ 格式/字数/矩阵覆盖/基建。

## 执行摘要

- **结论：PASS with warnings（附人工待办；0 🔴 阻断 / 广告位 zone 未配置为预期人工待办 + GSC + 图标）**
- 范围：1 站 `grimkeepwiki`（GrimKeep，appid 3509380，Resolution Games，2026-11-30 发售，$14.99，Adventure / Indie / RPG，Windows + macOS + PS5，16 语言，Mostly Positive 79% of 569），8 篇 guide + 2 路由页（`/faq`、`/tier-list`）。
- 事实基准：`keyword-results/grimkeep-sources.md`（O1–O6 官方、C1–C2 社区，抓取 2026-12-29）+ 本轮现抓 Steam appdetails（3509380）/ 商店页 HTML / News API（30 条，2025-04-24 → 2026-12-22）/ 官方站 grimkeepgame.com（首页 + /heroes/ /dice/ /combos/ /items/ /faq/）/ 2027 Q1 Roadmap 图（macOS Vision OCR）/ PlayStation Store concept 10014269 / GetNumberOfCurrentPlayers / Steam 评测页 / 讨论区。

## 1. Residue Scan

| 站点 | 攻略数 | 模板残留 | 状态 |
|---|---:|---|---|
| grimkeepwiki | 8 | `check-site-residue.mjs grimkeepwiki` exit 0：无 `{{UPPER_SNAKE}}` 占位符、无模板源站身份、无他站游戏名/域名 | ✅ Clean |

补充：`grep "ca-pub"` 0 命中；`lib/seo-config.ts` → `googleAnalyticsId: 'G-M6QJ4GLCGL'`（真 G- id）；`app/layout.tsx` 挂 `GoogleAnalytics` + `PageAdBanner` + `ADSTERRA_ZONES.global`（zones 文件为空，待人工填）；`app/page.tsx` 首页 FAQ_ITEMS 6 条（本站事实）；`app/faq/page.tsx` 15 条本站问答；`app/tier-list/page.tsx` 已填 4 层 PRIORITY_TIERS（S/A/B/C）+ How to Read + 6 条 SOURCES + Update Log（非空占位）；`lib/schema.ts` videoGameSchema 为 GrimKeep / Resolution Games / 2026-11-30 / genre Adventure, Indie, RPG / OS Windows, macOS / platform Steam, PC, macOS, PlayStation 5。`--no-codes` 模板 pattern 未命中 `lib/metadata.ts` → 手工把 4 条 codes/walkthrough/boss/achievements 关键词换成 how to play / characters / crucible / best build；`app/about/page.tsx` / `app/guides/page.tsx` / `app/page.tsx` / `lib/seo-config.ts` 的 codes 与 boss 模板措辞已改为本站措辞；`components/Header.tsx` tier-list 标签改为 `Hero Tier List`。

## 2. 内容量与写作规格

| # | slug | 页型 | 词数 | title 字符 | desc 字符 | 首段词 | H1 | 内链 | sources(Official/总) | 表格数(≥5行) |
|---|---|---|---:|---:|---:|---:|---:|---:|---|---:|
| 1 | grimkeep-beginner-guide | beginner | 1,580 | 57 | 156 | 55 | 1 | 4 | 7/8 | 3 (2) |
| 2 | grimkeep-crucible-guide | boss-or-mechanic | 1,394 | 58 | 156 | 50 | 1 | 4 | 6/7 | 3 (2) |
| 3 | grimkeep-dice-and-combos | boss-or-mechanic | 1,346 | 55 | 150 | 44 | 1 | 4 | 6/7 | 5 (2) |
| 4 | grimkeep-best-build-and-items | boss-or-mechanic | 1,470 | 55 | 153 | 49 | 1 | 4 | 5/6 | 4 (4) |
| 5 | grimkeep-all-characters | boss-or-mechanic | 1,245 | 58 | 153 | 55 | 1 | 4 | 5/6 | 3 (3) |
| 6 | grimkeep-roadmap-and-patch-notes | boss-or-mechanic | 1,560 | 59 | 154 | 49 | 1 | 5 | 6/6 | 3 (2) |
| 7 | grimkeep-bosses-and-final-boss | boss-or-mechanic | 1,333 | 56 | 151 | 58 | 1 | 4 | 6/7 | 2 (2) |
| 8 | grimkeep-release-date-price-and-platforms-faq | faq | 1,356 | 46 | 154 | 41 | 1 | 4 | 5/6 | 4 (1) |

- 合计 **11,284 词**（lint 同口径；≥8,000）；单篇 1,245–1,580（全部 ≥1,200）；title 46–59、description 150–156；H1=1（正文 markdown H1 1 条 + 页面模板 H1 1 个 → 线上 `<h1>` = 1）；首段 41–58 词（40–60）；`related` 全部块状数组、指向存在 slug。
- 页型覆盖：beginner（g1）+ faq（g8）+ boss-or-mechanic×6 + `/faq` 路由 + `/tier-list` 路由。**无 codes 页**（买断制单机 $14.99，官方无兑换码、词表无 codes 词）→ `--no-codes` 建站；「有没有兑换码」在 release FAQ 和 `/faq` 回答。
- 非文字元素：每篇 2–5 张数据表（≥5 行表格 1–4 张），满足 ≥1 个非文字元素；未使用竞品截图或 AI 生成假游戏画面；未放 SVG（与 motocrossthegamewiki 同口径，选结构化数据表）。
- 矩阵覆盖：`node scripts/keyword-coverage.mjs --slug grimkeep --check` exit 0，P0 8/8 = 100%；P1 0/3、P2 1/2（未落地，D+30 前按数据补）。
- lint：`node scripts/lint-guides.mjs grimkeepwiki` → exit 0，全部通过（0 ERROR / 0 WARN）。`--changed` 因目录 untracked 计 0 篇，全站口径 8/8 通过。
- 静态检查（build skill 口径）：8/8 title/description 长度、H1=1、related 块状 — 通过（title/desc 无重复）。

## 3. 编造检测（8/8 全量核对）

本轮现抓：appdetails（`3509380` cc=us）→ Resolution Games / Nov 30, 2026 / price 1499→1499（无折扣）/ Windows+mac true、linux false / 16 languages / achievements 30 / no dlc / no demos / recommendations 569；商店页 HTML「All Reviews: Mostly Positive (569)」「79% of the 569 user reviews」、`summary_num_positive_reviews 472`（`filter_options`）/ 商店页 `bSteamDeck false`（HTML 字段，与官方公告冲突，以公告为准）；News API 30 条；官方站 heroes / dice / combos / items / faq 五页；PS Store 4.48 / 234 ratings、$14.99、2026-11-30；GetNumberOfCurrentPlayers 142；Steam 评测 top-rated 10 条 + mostrecent 10 条；Steam 讨论区 147 active topics（逐帖读 8 帖）。

| 文件 | 抽查对象（游戏特有名词/数字） | 对照源 | 结果 |
|---|---|---|---|
| grimkeep-beginner-guide.md | (Dice Points + Combo Points) × Mult；5 dice；combo 表（Royal Court 100 CP 等）；11 骰类型；Sacrifice（Oct 20/23、Dec 4 Monkey Paw）；Beast/Huntress 数值与 perk；Death's Die；Skills limited to three；装备即解锁；「THE GAME IS VERY HARD」原话；Mostly Positive 79% of 569 | appdetails/商店页 HTML；官方站 combos/dice/faq；News Jun 25 / Nov 5 / Dec 1 / Oct 20 / Oct 23 / Nov 20 / Jul 23；C1 | ✅ 一致；Sacrifice 起始数与 Mystic 重置成本官方未公布 → 写 [Unconfirmed] |
| grimkeep-crucible-guide.md | Crucible 原话；order matters 原话；tens of thousands；handcrafted recipes；Grimoire 线索；Ritual / Duplicator 对比；Dec 22 crucible fix；Dec 1 'When you attack'；Oct 20 Duplicator full inventory；Dec 4 Nine of a Kind；Dec 9 行已删（非 Dec 9 来源）；one merge per run 标 [Unconfirmed]（社区说法） | 官方站 faq；News Nov 13 / Oct 20 / Dec 1 / Dec 2 / Dec 4 / Dec 22；C2 | ✅ 一致 |
| grimkeep-dice-and-combos.md | 公式；16 个 combo 全表与官方 CP（High Value 0 → Royal Court 100）；11 骰类型数值；Unidentified Brew/Potion/Scroll 原文；Unidentified Crystal 未公布 → [Unconfirmed]；Stacked pairs；Armored 20%→10%；Surgeon's Knife 等 | 官方站 combos/dice/items/faq；News Oct 23 / Dec 1 / Dec 4 / Dec 22；C2 | ✅ 一致 |
| grimkeep-best-build-and-items.md | 45 件官方 items 全表（4 Legendary / 14 Rare / 9 Uncommon / 18 Common）逐字；Dec 4 Studded Pauldron nerf 原话；Monkey Paw 重做；Armored 20→10%；Dec 9 物品变更；三套 editorial 构筑；「billion damage」原话 | 官方站 items；News Dec 4 / Dec 9；C1、C2 | ✅ 一致；editorial 构筑明确标注 |
| grimkeep-all-characters.md | 7 英雄 HP/Gold/Perk/起手道具全表（官方 heroes 页原文）；Prisoner +2 consumable slots；Dunce starting gold 200 vs Dec 9 改 50 冲突已写明；Feral 解锁线索；Dec 22 解锁修复；Win Badge / Run History 只记 1.4 后；16 hero skills 未公布 → [Unconfirmed]；Once Prince 解锁条件未公布 → [Unconfirmed] | 官方站 heroes/faq；News Nov 20 / Dec 22 / Oct 23 / Nov 5 / Dec 9；C1、C2 | ✅ 一致；未编造未公布解锁条件 |
| grimkeep-roadmap-and-patch-notes.md | 2027 Q1 Roadmap 图 OCR 文本（Patch 5：New Tutorial / Run History / Victory Badge / Bug Fixes；Major update：The Piper / CORRUPTION MODE / The Soldier / The Stranger）；Dec 22 v1.4 全量要点；Dec 9 / Dec 4 / Dec 2 / Dec 1 / Nov 30 要点；Dec 18 recap；launch-week 35% off | 官方站 roadmap 图；News Nov 30 → Dec 22（7 条 post-launch） | ✅ 一致（OCR 读图，date/原文经 API 复核） |
| grimkeep-bosses-and-final-boss.md | Princess = final boss；"second or third stage"（Dec 2）；Town Crier / Weaver / We The People 非 Boss（Dec 4 Bestiary 图标修复）；The Weaver / The Anger / The Grimalkin / The Portal / The Tumid / The Ram / The Maggot / The Housekeeper；intent 机制；60+ unique monsters；Wyvern 标 [Community] 且注明非官方名 | 官方站 faq；News Dec 2 / Dec 1 / Dec 4 / Oct 20 / Oct 23 / Dec 9 / Jun 25 / 2025-06-02；商店页；C1、C2 | ✅ 一致；各 Boss HP/招式未公布 → 明确 [Unconfirmed] |
| grimkeep-release-date-price-and-platforms-faq.md | Nov 30, 2026；$14.99（Steam & PS）；Windows + macOS；Steam Deck Verified + Steam Machine Verified；PS5；无 Switch / Xbox；demo Oct 6–26 下架；16 langs（vs 官方 FAQ 15 → 已注明）；Mostly Positive 79% of 569；PS 4.48/234；142 players；30 achievements；无 metacritic / 无 codes / 无 DLC | appdetails/商店页 HTML；官方站 faq；PS Store；News Nov 30 / Oct 27；GetNumberOfCurrentPlayers；C1 | ✅ 一致 |

- **诚实标注**：`[Unconfirmed]` 多处（Sacrifice 起始数、Unidentified Crystal 效果、Once Prince/Prisoner/Tailor/Dunce 解锁条件、16 hero skills 列表、各 Boss HP/招式、地图总数、metacritic、Switch/Xbox、peak 在线、Crystal 效果等）；`[Community]` 标出玩家说法（Wyvern、1,000 防御成就、Royal Court 60K/109K、Armored×1k 等）。
- **QA 自查修正**：① 初稿写了 "49 items" → 核对官方 items 页实际 45 张卡（4/14/9/18），全部改为 45 并重写了 items 全表；② 删掉 best-build 里误写的 "Dagger (Knife)" → 用官方名 **Knife**；③ 删掉 crucible 表里不存在的 Dec 9 行；④ 删掉 roadmap 里 DevLog 5 的误引（DevLog 5 讲美术，不是路线图）；⑤ 修正 Dunce starting gold 冲突（heroes 页 200 vs Dec 9 改 50 → 写以新版为准）；⑥ 改掉 references：`lib/metadata.ts` 4 个模板关键词（codes/walkthrough/boss guide/achievements）→ 本站关键词；7. 官方 FAQ 写 15 languages 而 Steam 写 16 → 两处官方数字都列出并说明。
- **内部一致性**：Resolution Games、2026-11-30、$14.99、16 语言、Mostly Positive 79% of 569、142 online、Royal Court 100 CP、Beast 250 HP / Huntress 200 HP / Feral 150 HP、45 件道具、2027 Q1 roadmap 三新英雄名一致。
- **竞品复制检查**：本轮未抓取任何竞对攻略站；全部来自官方源 + Steam 评测/讨论（标 Community）。

## 4. 基建检查

| 站点 | Lint | Residue | Build | SEO 本地 | SEO 线上 | Deploy | 线上 200/H1 | Dashboard 注册 | GA4 | GSC 文件 | Ad slots |
|---|---|---|---|---|---|---|---|---|---|---|---|
| grimkeepwiki | ✅ 0/0（全站 8/8；`--changed` 因 untracked 计 0） | ✅ exit 0 | ✅ 21/21 | ✅ ERROR 0 / WARN 1 | ✅ exit 0：ERROR 0 / WARN 10 | ✅（`grimkeepwiki-albd314qf-…`；deploy-log ok 05:00:02） | 16 路由 200 + icon + GSC 文件，guide H1=1，sitemap 16 loc，坏路径 404 | ✅ `check-dashboard-registry --site` exit 0 | ✅ G-M6QJ4GLCGL / property 571853052 | `google12f8715471cef7b7.html` 在线 200；GSC 属性待人工建 | ⚠️ exit 1（空 zone 预期） |

线上核验命令与结果：`dig +short @1.1.1.1 grimkeepwiki.vercel.app` → `64.29.17.67` / `216.198.79.67`。`curl --resolve` 逐个：`/` `/guides` `/faq` `/tier-list` `/about` `/privacy` `/terms` `/contact` + 8 篇 guide 全 **200**；16 个 HTML 路由 `<h1>` = 1；8 篇 guide 页 2–5 个 `<table>`；sitemap **16 loc**（8 静态 + 8 guide）；页面含 `G-M6QJ4GLCGL`；`/guides/nonexistent-page-xyz` 返回 **404**；`vercel inspect` → Ready + Aliases 含 `https://grimkeepwiki.vercel.app`；首页 `<title>` = GrimKeep Wiki；线上内容级 grep 命中（各页关键文本）。
`seo-check --live` 明细：ERROR 0 / WARN 10（S-CANONICAL-STATIC×1、L-CANONICAL×4、L-TITLE-LEN×5）——均为 2026-10-29 决定暂不处理项（canonical 与 title 长度；线上 title 长于 frontmatter 是模板 `%s · 站名` 追加）。

## 5. 🟡 警告 / 待人工

1. **广告位（人工）**：`check-ad-slots.mjs grimkeepwiki --live` exit 1 —— `zone global/SocialBar 无广告 ID`、`zone guide/NativeBanner 无广告 ID`。预期：新站 zones 为空，待飞书「站点台账(人工)2026-12」填两列后 20:00 回填并重部署；未手改 zones 文件；layout 已挂两个位（`PageAdBanner` + `ADSTERRA_ZONES.global`）。
2. **GSC**：模板验证文件在线 200；GSC 属性待人工/主 Agent 建并验证，之后 `gsc-submit-sitemaps.mjs` 自动提交。
3. **Dashboard 线上生效**：`dashboard/lib/sites.ts` 已注册（new-site 写入），`check-dashboard-registry --site` exit 0；线上 dashboard 需 main agent 确认并部署。
4. **SEO WARN（不处理）**：canonical（S-CANONICAL-STATIC×1 + L-CANONICAL×4）、title 长度（L-TITLE-LEN×5）。
5. **图标**：`public/icon.png` 仍为模板图标。
6. **STATS / build-history / delivery**：未跑 `update-stats.mjs`（按任务要求不动，交主 Agent）。
7. **P1 候选未建**：grimkeep-the-ritual-guide / grimkeep-hero-skills / grimkeep-unlocks-and-progression（矩阵 P1 保留，D+30 前补）。
8. **官方站冲突已记录**：Steam HTML `bSteamDeck false` vs 官方公告 Steam Deck Verified（以公告为准）；heroes 页 Dunce 200 Gold vs Dec 9 改 50（以补丁为准）；官方 FAQ 15 语言 vs Steam 16（两处都列）。
9. **`--no-codes`**：模板 pattern 未命中 `lib/metadata.ts` 的 codes 关键词，已手工替换（与 motocrossthegamewiki 同处理）。
