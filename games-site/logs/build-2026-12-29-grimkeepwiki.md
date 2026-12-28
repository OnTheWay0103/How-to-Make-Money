# BUILD-2026-12-29-grimkeepwiki — 建站记录

- 任务：BUILD-2026-12-29-grimkeepwiki（2026-12-29 建站队列 #3，C 池）
- 日期：2026-12-29
- 站点目录：`grimkeepwiki/`
- 域名：`https://grimkeepwiki.vercel.app`
- 游戏：**GrimKeep**（Steam appid 3509380），开发商=发行商 **Resolution Games**，**2026-11-30** 发售（Steam `release_date` "Nov 30, 2026"；PS Store `releaseDate` 2026-11-30），Adventure / Indie / RPG，**$14.99 USD**（Steam 2026-12-29 抓取 initial 1499 / final 1499 / discount 0；PS Store $14.99），Steam 平台 **Windows + macOS**（linux false），**PS5 同步发售**，**16 语言**（English 全音频），Steam 评测 **Mostly Positive — 79% of 569**（2026-12-29），PS Store **4.48 / 234 ratings**，同时在线 **142**（`GetNumberOfCurrentPlayers`，2026-12-29）
- 版本基准：**Patch of December 22, 2026（v1.4）**（官方公告原文称 "version 1.4"）；最新 Steam 公告 **2026-12-22「Patch Notes: Dec 22 - Happy Holidays!」**
- 关键词报告：`keyword-results/grimkeep.md`（2026-12-22 采集：原始建议 204 / 去重 143 / 有效词条 47 / 独立词 47 / 近重复变体 0 / 噪声率 67.1% / 品牌锚定率 32.9%）
- 前置产物：`keyword-results/grimkeep-matrix.md`、`keyword-results/grimkeep-sources.md`

## 1. 候选证据与三道闸

- `logs/daily-scan-2026-12-29.json` buildQueue #3：GrimKeep（appid 3509380，**C 池**，发售 2026-11-30，D+28，评测 569，独立词 47，攻略型词 17，攻略型占比 36.2%，P_eff 1，lifecycle **未定**：绿灯 0 / 红灯「无多人·无工坊」/ 未核 3 项）。
- 闸 1 需求：独立词 47 ≥ 20，攻略型 17 ≥ 15 — 通过。
- 闸 2 竞争：`logs/daily-scan-2026-12-29.md` 队列 #3 `P_eff=1<3` gate2 过 → 无撞名，词表指向 Resolution Games 的骰子构筑 roguelite。差异化：全站只引官方原文（Steam appdetails / 商店页 / 30 条 Steam 公告 / 官方站 heroes·dice·combos·items·faq / PS Store / roadmap 图）+ 逐条标注，数值带日期，未确认项标 `[Unconfirmed]`，不抄竞对正文或数值。
- 闸 3 内容可写：官方源 O1–O6（Steam appdetails + 商店页 HTML → 85 字段；Steam News 30 条 2025-04-24→2026-12-22；官方站 5 页 /heroes/ /dice/ /combos/ /items/ /faq/；2027 Q1 roadmap 图；PS Store concept 10014269；GetNumberOfCurrentPlayers）+ 社区源 C1（Steam 评测 top-rated 10 条 + mostrecent 10 条）、C2（Steam 讨论区 147 active topics，读 8 帖）可填满 8 页且每页 ≥2 源含 ≥1 官方 — 通过。
- **生命周期人工判定（coordinator 要求）**：daily-scan 红灯只有 1 条（无多人 / 无工坊），未核 3 项不计票 → 按「长期候选」流程，但只做首批 8 页、不做额外扩页。**Build/职业/卡组深度人工判**：**有** — 官方明确"200+ items with endless combinations"、"16 hero skills to unlock"（run 内限 3 个）、"11 dice types"、3 条 special encounters（Ritual / Duplicator / Crucible）、7 个英雄各带独特 perk；这是明显的 Build/卡组深度信号（绿灯）。更新频率：上线 29 天已出 5 个补丁（Dec 1 / 2 / 4 / 9 / 22）+ Dec 18 recap，且 roadmap 列出 3 个新英雄 + Corruption Mode → 更新活跃（可记为绿灯信号）。评测曲线：Steam top-rated 页为赞/踩混排（10 条中 8 条负评），近期 30 天% 未取到 → [Unconfirmed]。**综合**：绿灯信号 ≥2（Build 深度 + 更新频率）→ 维持长期候选方向；D+30 按 PV 复核。
- 站目录预检：`grimkeepwiki/` 初始不存在。
- **简报前提与官方源核验**：`developers` = ["Resolution Games"]、`publishers` = 同；`release_date` Nov 30, 2026；`price_overview` 1499 / 1499 / discount 0；`platforms` Windows true / mac true / linux false；`categories` Single-player, Steam Achievements, Full controller support, Custom Volume Controls, Mouse Only Option, Playable at your own pace, Playable without Timed Input, DualSense Controller Support, Save Anytime, Touch Only Option, Steam Cloud, Family Sharing；`controller_support` full；无 `dlc`、无 `demos`；`achievements.total` 30；`supported_languages` 16；评测 Mostly Positive 79% of 569（商店页 HTML `summary_num_positive_reviews 472 / summary_num_reviews 569`）；同时在线 142；PS Store 4.48 / 234 ratings。
- **官方源缺口记录**：① `store.steampowered.com/appreviews` JSON 端点 302 回首页（2026-12-29）→ 评测数取商店页 HTML；近期 30 天评测百分比未取到 → [Unconfirmed]；② Steam 评测 top-rated 页 10 条中 8 条负评（browsefilter=toprated 按 helpfulness 并非按评分），只引述不作统计；③ Steam 公告 `eventcomments/<gid>` 302 回列表、`/news/app/3509380/view/<gid>` 回 news hub → 公告统一引 `https://store.steampowered.com/news/app/3509380` 与 ISteamNews API；④ 官方站 roadmap 图经 macOS Vision OCR 读取（PNG 3299×852，OCR 原文 "Patch 5: New Tutorial / Run History / Victory Badge / Bug Fixes" + "Major update: New Character The Piper / CORRUPTION MODE / The Soldier / The Stranger"），未直接目视；⑤ PS Store 只取到评分汇总，未取到文字评测；⑥ Metacritic 未在官方渠道见到 → [Unconfirmed]；⑦ 官方未公开 16 hero skills 完整清单（只 4 个新技能名）、4 个后期英雄的解锁条件、各 Boss HP/招式 → 全部 [Unconfirmed]，未编造。
- **官方源冲突记录**：① Steam 商店页 HTML 内嵌 `bSteamDeck: false` vs 官方 10-09 公告「GrimKeep is now Steam Deck verified」与官方 FAQ → 以官方公告为准（Steam Deck Verified），HTML 字段仅记录；② 官方 heroes 页 The Dunce 200 Gold vs Dec 9 补丁「Reduced starting gold from 200 to 50」→ 以补丁为准（50），正文标注冲突；③ 官方 FAQ 写 15 languages vs Steam appdetails 16（多 Turkish）→ 两处都列；④ Oct 6 公告「30 hero skills」vs 商店页/官方 FAQ「16 hero skills」→ 以商店页 16 为准并注明。
- **竞对发现**（只用于题材，不引正文）：`logs/daily-scan-2026-12-29.md` 队列 #3 P_eff=1；本轮未抓取任何竞对站。

## 2. 事实基准（Steam appdetails / 商店页 HTML / News API / 官方站 / PS Store / Steam API，2026-12-29 抓取）

- `name` GrimKeep；`steam_appid` 3509380；`type` game；`is_free` false；`required_age` 0；`coming_soon` false；`controller_support` full。
- `developers` ["Resolution Games"]；`publishers` 同；`website` https://grimkeepgame.com/；`support_info` url https://www.resolutiongames.com/support、email 空。
- `release_date` **Nov 30, 2026**；`genres` Adventure, Indie, RPG。
- `price_overview`（US）：initial 1499 / final 1499 / discount 0 → **$14.99**；PS Store USD 14.99，releaseDate 2026-11-30。
- `platforms`: Windows true / mac true / linux false。
- `categories`: Single-player, Steam Achievements, Full controller support, Custom Volume Controls, Mouse Only Option, Playable at your own pace, Playable without Timed Input, DualSense Controller Support, Save Anytime, Touch Only Option, Steam Cloud, Family Sharing。
- `supported_languages` **16**：English*（全音频）, French, Italian, German, Spanish - Spain, Portuguese - Brazil, Portuguese - Portugal, Russian, Simplified Chinese, Swedish, Ukrainian, Japanese, Korean, Traditional Chinese, Polish, Turkish。
- `recommendations.total` 569；商店页 HTML：`All Reviews: Mostly Positive (569)`，79% positive；`summary_num_positive_reviews 472 / summary_num_reviews 569`；`filter_options` nReviewsPositive 472 / nReviewsNegative 120 / nReviewsSteamPurchase 569 / nReviewsNonSteamPurchase 23。
- `achievements.total` **30**；highlighted 10 条；`movies` 2 条（Gameplay Preview 257421846、Launch Trailer 257520873）；截图 8；ratings dejus 10 / steam_germany 12 / igrs 13；`content_descriptors` 空。
- About This Game 原文摘录：「GrimKeep is a roguelite dice-builder in a nightmare fairytale. Find items, roll your dice, and optimize your build to fire off massive damage. Cut through the horrors in the cursed city to get to the Princess. Then end her.」「Big Damage Isn't Rolled. It's Built.」「Further enhance your build at the Crucible. Melt items and their abilities into something new.」「200+ items with endless combinations / 60+ unique monsters / 7 playable heroes / 11 dice types / 16 hero skills to unlock」「Made With Love: …made by a small dev team…」
- `pc_requirements` Min：Win 10 / i3-4130 or FX-4300 / 4 GB / DX11 1GB VRAM (HD 4400 / GT 730 / R7 240) / 1 GB；Rec：Win 10/11 64-bit / i5-8400 or Ryzen 5 2600 / 8 GB / GTX 1050 or RX 560 or Iris Xe 2GB / 1 GB。`mac_requirements` Min：macOS 12 Monterey+ / M1 or Core i5 (2015+) / 4 GB / Metal GPU / 1 GB；Rec：macOS 13 Ventura+ / M1+ / 8 GB / M1 GPU+ / 1 GB。linux 全 TBD。
- **官方站**：/heroes/ 7 英雄全表（HP / Gold / Perk / Starts With，逐字）；/dice/ 11 种骰子；/combos/ 16 个 combo 全表（High Value 0 → Royal Court 100 CP）+ 公式；/items/ 45 件物品全表（4 Legendary / 14 Rare / 9 Uncommon / 18 Common）；/faq/ 25+ 条问答原文。
- **官方站 roadmap 图（OCR）**：2027 Q1 Roadmap（Approximate timeline）：Patch 5（New Tutorial / Run History / Victory Badge / Bug Fixes）；Major update（The Piper + Items / CORRUPTION MODE / The Soldier + Items / The Stranger + Items）。
- **Steam News 30 条（2025-04-24 → 2026-12-22）**：post-launch 7 条官方公告（Nov 30 首发 / Dec 1 Day 2 / Dec 2 Day 3 / Dec 4 / Dec 9 / Dec 18 Updates Since Launch / Dec 22 Happy Holidays v1.4）+ 12 条 pre-launch devlog / demo / alpha / dev update；除 1 条 PlayGround.ru 第三方转载外均为 `steam_community_announcements`。
- **社区（仅交叉，标 Community）**：Steam 评测 top-rated 10 条（8 负 2 正：难度、RNG、进度慢；正面：美术、深度）+ mostrecent 10 条；Steam 讨论区 147 active topics（读 8 帖）：「Wyvern is…」「Tale Continues Acheivement」「Share your largest hits!」「Favorite Encounter?」「Whats your fastest victory run?」「Ideas」「关于吹笛人之笛的反馈」「Devs- Great update (Dec 22)」。

## 3. 关键词依据（与矩阵对应）

- 词库簇（47 独立词）：best build / best character / best class / best skills（→ `grimkeep-best-build-and-items` + `/tier-list`）；all characters / bosses / final boss / how to unlock characters / how to unlock all characters / how to unlock the ones prince / unlock characters（→ `grimkeep-all-characters` + `grimkeep-bosses-and-final-boss`）；all items / crucible items / unidentified items / unidentified brew / unidentified crystal / unidentified scroll（→ `grimkeep-dice-and-combos` + `grimkeep-crucible-guide` + `grimkeep-best-build-and-items`）；how to sacrifice（→ `grimkeep-beginner-guide`）；crucible guide / crucible / crucible combinations / crucible combos / crucible recipes（→ `grimkeep-crucible-guide`）；trophy guide（→ P1 grimkeep-unlocks-and-progression）；release date / game price / ps5 / ps5 price / ps5 release date / ps5 review / game review / review / steam / steam charts / steam key / switch / demo / metacritic / reddit（→ `grimkeep-release-date-price-and-platforms-faq`）；the ritual（→ P1 grimkeep-the-ritual-guide）；games / gameplay / board game / igg games / game ai（品牌混词，不建页；`grimkeep board game` 等不作独立页）；update/roadmap 类由 steam 公告簇承担（→ `grimkeep-roadmap-and-patch-notes`）。
- 噪声/撞名（67.1%，不建页）：`grim keeper dqm` / `grim keeper lego` / `grim kleaper` / `grim dawn` / `grimmkin` 等近音无关。
- 矩阵：`keyword-results/grimkeep-matrix.md`（6 组 MECE：入门与构筑、骰子/组合/必买道具、角色与解锁、版本与路线图、Boss 与敌人、购买信息；P0 8 行 = 8 篇 guide 全覆盖；`/faq` 与 `/tier-list` 路由单列不占行；P1 3 行未建：grimkeep-the-ritual-guide / grimkeep-hero-skills / grimkeep-unlocks-and-progression；P2 2 行：grimkeep-troubleshooting / grimkeep-run-history-and-stats）。
- `node scripts/keyword-coverage.mjs --slug grimkeep --check` → **exit 0，P0 8/8 = 100%**，P1 0/3（D+30 前补）。

## 4. 页面矩阵（8 篇 guide + 2 个路由）

| slug / 路由 | 搜索意图 | 页型 | 词数 | 非文字元素 | title / desc 字符 |
|---|---|---|---:|---|---|
| `/guides/grimkeep-beginner-guide` | 新手上手：公式 (Dice Points + Combo Points) × Mult、5 dice 回合循环、Royal Court 100 CP、11 骰类型、Sacrifice 机制、Beast vs Huntress、首小时 6 步 | beginner | 1,580 | 3 表（2 张 ≥5 行） | 57 / 156 |
| `/guides/grimkeep-crucible-guide` | Crucible：两件熔一件、**顺序不同结果不同**、tens of thousands 组合、Grimoire 线索、Ritual / Duplicator 对比、Dec 22 修复、one merge per run [Unconfirmed] | boss-or-mechanic | 1,394 | 3 表（2 张 ≥5 行） | 58 / 156 |
| `/guides/grimkeep-dice-and-combos` | 公式、16 Combo 全表、11 骰类型、Unidentified Brew/Potion/Scroll/Crystal、扩骰/扩槽、状态效果 | boss-or-mechanic | 1,346 | 5 表（2 张 ≥5 行） | 55 / 150 |
| `/guides/grimkeep-best-build-and-items` | 构筑轴（Kinds / Sixes / Straights / Fives / Ones / Reroll）、Dec 4 Studded Pauldron 削弱、45 件官方 items 全表（逐字）、3 套 editorial 构筑 | boss-or-mechanic | 1,470 | 4 表（4 张 ≥5 行，items 表 45 行） | 55 / 153 |
| `/guides/grimkeep-all-characters` | 7 英雄全表（HP/Gold/Perk/Starts With）、解锁状况、Feral 解锁线索、Dec 22 unlock 修复、Win Badge、16 hero skills [Unconfirmed]、Once Prince 解锁 [Unconfirmed] | boss-or-mechanic | 1,245 | 3 表（3 张 ≥5 行） | 58 / 153 |
| `/guides/grimkeep-roadmap-and-patch-notes` | 2027 Q1 Roadmap 图（Patch 5 / Major update The Piper·CORRUPTION MODE·The Soldier·The Stranger）、Dec 22 v1.4 全量、Dec 9 / 4 / 2 / 1 / Nov 30 要点、Dec 18 recap、平衡时间线、非 gameplay 新增 | boss-or-mechanic | 1,560 | 3 表（2 张 ≥5 行） | 59 / 154 |
| `/guides/grimkeep-bosses-and-final-boss` | Princess = final boss（second or third stage）、官方点名敌/Boss 表、intent 机制、社区报告（Wyvern 等标 Community）、未公布 HP/招式 [Unconfirmed] | boss-or-mechanic | 1,333 | 2 表（2 张 ≥5 行） | 56 / 151 |
| `/guides/grimkeep-release-date-price-and-platforms-faq` | Nov 30 2026、$14.99、Steam Win+Mac、Steam Deck Verified、PS5、无 Switch/Xbox、demo Oct 6–26 下架、16 语言、Mostly Positive 79% of 569、PS 4.48/234、142 online、无 metacritic、无 codes、无 DLC | faq | 1,356 | 4 表（1 张 ≥5 行） | 46 / 154 |
| `/faq`（app/faq/page.tsx） | 15 条购买前问答 + FAQPage JSON-LD | faq | — | FAQPage JSON-LD | title 62 / desc 150 |
| `/tier-list`（app/tier-list/page.tsx） | 4 层 PRIORITY_TIERS（S/A/B/C）：S = Beast + Huntress；A = Feral / Tailor / Once Prince；B = Prisoner / Dunce；C = 起手道具优先级 + How to Read + 6 条 Sources + Update Log | tier-list | — | 4 层 tier 展示 + Sources | title 72 / desc 153 |

- 合计 guide 正文词数：**11,284**（lint 口径；单篇 1,245–1,580，全部 ≥1,200）；lint 0 ERROR / 0 WARN；静态检查 8/8 通过。
- H1 全 1；`related` 块状数组 6 条且全部指向存在 slug；sources 6–8 条且官方 5–7 条；**非文字元素 = 数据表**（每篇 2–5 张表，其中 ≥5 行 1–4 张；未使用竞品截图或 AI 生成假游戏画面；未加 SVG，与 motocrossthegamewiki 同口径）。
- **数字来源口径**：价格/平台/语言/配置/评测取 2026-12-29 appdetails + 商店页 HTML；同时在线取同日 `GetNumberOfCurrentPlayers`；Combo 表 / 骰子数值 / 英雄数值 / 45 件 items 取官方站对应页逐字；补丁要点取 Steam News API 原文；PS Store 评分取 PS Store 页面；roadmap 取官方 roadmap 图 OCR。DLC、Dunce Gold 冲突、Steam Deck HTML 冲突、15 vs 16 语言、30 vs 16 hero skills 均已按官方源标注。

## 5. 使用的来源（URL + 抓取日期 2026-12-29）

官方（A 级，O1–O6）：
- O1 Steam appdetails：https://store.steampowered.com/api/appdetails?appids=3509380&l=english&cc=us ；商店页：https://store.steampowered.com/app/3509380/GrimKeep/
- O2 Steam News：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3509380&count=100&maxlength=0&format=json （30 条，2025-04-24→2026-12-22）；公告页 https://store.steampowered.com/news/app/3509380
- O3 官方站：https://grimkeepgame.com/ ，/heroes/ ，/dice/ ，/combos/ ，/items/ ，/faq/
- O4 2027 Q1 Roadmap 图：https://clan.steamstatic.com/images/45576167/6faa1e86d7db89953b293be69189171020e924c5.png （Dec 22 公告内嵌；store 同图）
- O5 PlayStation Store：https://store.playstation.com/en-us/concept/10014269/
- O6 在线人数：https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=3509380 （142）

社区（B 级，C1–C2）：
- C1 Steam 评测：https://steamcommunity.com/app/3509380/reviews/?browsefilter=toprated&p=1&b=english ；https://steamcommunity.com/app/3509380/reviews/?browsefilter=mostrecent&p=1&b=english
- C2 Steam 讨论区：https://steamcommunity.com/app/3509380/discussions/ （147 active topics，读 8 帖）

## 6. 执行证据链

| 步骤 | 命令 | 退出码 | 结果 |
|---|---|---:|---|
| 生成站点 + GA4 | `node scripts/new-site.mjs --slug grimkeep --name "GrimKeep" --developer "Resolution Games" --publisher "Resolution Games" --release-date 2026-11-30 --steam-id 3509380 --dir grimkeepwiki --no-codes --force`（首次无 --no-codes 建出后按「无兑换码」重建） | 0 | 站点生成；GA4 一次成功：**propertyId 571853052 / measurementId G-M6QJ4GLCGL**；`dashboard/lib/sites.ts` 写入（新增 GrimKeep Wiki）；`.agent/ga4-ids.json` 写入；飞书「站点台账(人工)2026-12」补行（站点 + GA4 两列）；⚠️ `--no-codes` 模式未命中 `lib/metadata.ts` 的 codes 关键词 → 手工把 "GrimKeep walkthrough/tips/tier list/codes/beginner guide/boss guide/achievements" 换成 how to play / characters / crucible / best build 等本站关键词；`app/about/page.tsx` / `app/guides/page.tsx` / `app/page.tsx` / `lib/seo-config.ts` / `lib/metadata.ts` 模板 boss/codes 措辞已改为本站措辞；`components/Header.tsx` tier-list 标签改为 `Hero Tier List`；`lib/schema.ts` 的 OS 改 "Windows, macOS"、genre 改 Adventure/Indie/RPG、platform 改 Steam/PC/macOS/PlayStation 5 |
| lint | `node scripts/lint-guides.mjs grimkeepwiki` | 0 | 全部通过（8 篇，0 ERROR / 0 WARN）；`--changed` 因目录 untracked 计 0 篇 |
| 静态检查 | 内联脚本（title/description 长度、H1、首段词数、related 块状、sources、表数） | 0 | 8/8 通过；无重复 title/desc |
| 残留 | `node scripts/check-site-residue.mjs grimkeepwiki` | 0 | 无模板残留 |
| 矩阵覆盖 | `node scripts/keyword-coverage.mjs --slug grimkeep --check` | 0 | P0 8/8 = 100%；P1 0/3 |
| SEO 本地 | `node scripts/seo-check.mjs --site grimkeepwiki` | 0 | ERROR 0 / WARN 1（S-CANONICAL-STATIC，已知缺口） |
| build | `pnpm install` + `pnpm build` | 0 | ✓ Compiled successfully；21/21 静态页（8 guide + /、/guides、/faq、/tier-list、/about、/privacy、/terms、/contact、/robots.txt、/sitemap.xml …）；vercel.json installCommand=pnpm install、geist 自托管已核对 |
| Vercel link | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" vercel link --yes --project grimkeepwiki --scope team_Mwrd2QP7hPgKN6pawiY5tOCm` | 0 | 创建项目 `prj_93rDRzy5UCrmosPylpBxagiMQGuH` + `.vercel/project.json` + `.env.local`（gitignored） |
| 部署 #1 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh grimkeepwiki` | 0 | `grimkeepwiki-pz40ekvl3-…vercel.app`；deploy-log ok（04:58:07）；`vercel inspect` 确认 Aliases 含 `https://grimkeepwiki.vercel.app` |
| 内容修订后重新构建/部署 #2 | 改首页 genre-line 为本站措辞（dice and combo explainers / Crucible recipes / hero unlock guides） | 0 | `grimkeepwiki-albd314qf-…vercel.app`；deploy-log ok（05:00:02）；inspect Ready；Aliases 含 `https://grimkeepwiki.vercel.app`；线上内容级 grep 命中新文本 |
| 线上验证 | `dig +short @1.1.1.1 grimkeepwiki.vercel.app` → 64.29.17.67 / 216.198.79.67 + `curl --resolve` | 0 | `/`、`/faq`、`/tier-list`、`/guides`、8 篇 guide、`/about`、`/privacy`、`/terms`、`/contact`、`/icon.png`、`/google12f8715471cef7b7.html`、`/sitemap.xml`、`/robots.txt` 全部 **200**；16 个 HTML 路由 `<h1` 全 = 1；sitemap **16 loc**（8 静态 + 8 guide）；guide 页含 `G-M6QJ4GLCGL`；不存在路径返回 **404** |
| SEO 线上 | `node scripts/seo-check.mjs --site grimkeepwiki --live --report logs/seo-fix-grimkeepwiki.md` | 0 | ERROR 0 / WARN 10（S-CANONICAL-STATIC×1、L-CANONICAL×4、L-TITLE-LEN×5；均为 WARN 口径暂不处理项） |
| 广告位 | `node scripts/check-ad-slots.mjs grimkeepwiki --live` | 1 | ⚠️ 预期：`zone global/SocialBar 无广告 ID`、`zone guide/NativeBanner 无广告 ID`（人工待办：飞书「站点台账(人工)」填两列）；layout/PageAdBanner/GuideLayout 挂载已核对 |
| 看板注册 | `node scripts/check-dashboard-registry.mjs --site grimkeepwiki` | 0 | ✓ 已在 dashboard 注册 |
| build-history / STATS / delivery | 未动（按任务要求交主 Agent） | — | — |

## 7. 待人工 / 后续

1. **广告位（人工）**：飞书「站点台账(人工)2026-12」填 `grimkeepwiki` 的两个广告位代码（global + guide），20:00 sync-ledger-manual 回填并部署；MUST NOT 手改 `lib/adsterra-zones.ts`。
2. **GSC**：模板验证文件 `public/google12f8715471cef7b7.html` 在线 200；GSC 账号（zhaoq8278@gmail.com，profile 7）尚未建属性并验证 → 待人工/主 Agent 处理，随后 `gsc-submit-sitemaps.mjs` 自动提交。
3. **Dashboard 线上生效**：`dashboard/lib/sites.ts` 已本地注册（new-site 写入）；确认线上 dashboard 是否含新站（若 webhook 未自动生效，按既有做法手工部署 dashboard）。
4. **STATS / build-history / delivery**：未跑 `node scripts/update-stats.mjs`、未写 build-history、未写 delivery（按任务要求交主 Agent）。
5. **`public/icon.png`** 仍为模板图标。
6. **`--no-codes`**：`lib/metadata.ts` 的 codes 关键词已手工替换（模板 pattern 未命中）。
7. **P1 候选未建**：grimkeep-the-ritual-guide、grimkeep-hero-skills、grimkeep-unlocks-and-progression（矩阵 P1 行保留，D+30 前按数据补）；P2：grimkeep-troubleshooting、grimkeep-run-history-and-stats。
8. **本地 `.env.local` / `.vercel/` 不入库**；commit 时若受全局 gitignore 影响需 `git add -f grimkeepwiki/public/`（`public/google*.html`、`public/icon.png`）。
9. 本轮未跑 git commit / push（主 Agent 统一提交）。
10. **生命周期人工判定**：绿灯信号 ≥2（Build/职业/卡组深度 = 有：200+ 道具 / 16 技能 / 11 骰 / 3 遭遇、更新频率 = 29 天 5 补丁 + roadmap 3 新英雄 + Corruption Mode）；红灯仍只有 1 条（无多人/无工坊）；评测曲线 [Unconfirmed] → 按长期候选方向，但只建首批 8 页，D+30 按 PV 复核，不做额外扩页（按任务要求）。
11. **官方源冲突记录**（已写进正文/记录）：Steam HTML bSteamDeck false vs 公告 Steam Deck Verified；Dunce Gold 200 vs 50；15 vs 16 语言；30 vs 16 hero skills → 均按较新官方源或商店数据明示并注明冲突。
12. **数据来源提醒**：各 Boss HP/招式、16 hero skills 清单、4 个后期英雄解锁条件、Unidentified Crystal 效果、metacritic、近期 30 天评测%、peak 在线均标 [Unconfirmed]；社区说法均标 [Community]。
