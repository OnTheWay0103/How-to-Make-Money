# QA Report — redball4wiki (BUILD-2026-12-15-redball4wiki)

- 日期：2026-12-15
- 模式：quick（审新增 8 篇攻略 + 模板路由 /faq /tier-list + 基建复查）
- 站点：`redball4wiki/`（Red Ball 4 Wiki，appid 5030470）
- 范围：8 篇 `content/guides/*.md` + `app/page.tsx`、`app/faq/page.tsx`、`app/tier-list/page.tsx`、`content/home-content.md`、`lib/schema.ts`、`lib/seo-config.ts`、components Header/Footer
- 结果：✅ PASS（0 🔴 / 0 P0-P1 内容问题；记录若干非阻断观察项）

## 执行摘要

8 篇攻略与 2 个模板路由已全部填实并上线。内容事实以 Steam 官方 API/商店页、Steam 成就页、Steam 全局成就百分比 API、Steam News API 与开发商官网 rbdynamics.games 为主，社区 Fandom / Armor Games / Steam 评测与讨论只作 Community 线索；所有未确认项均以 `[Unconfirmed]` 英文标注。无虚构 Boss 名、无编造数值、无中文标记泄漏（仅模板注释含中文，非正文）。

QA 判定：**✅ PASS**，可交主 Agent 验收。

## 发现清单

| # | 严重度 | 站点 | 文件 | 问题类型 | 描述 | 建议操作 |
|---|---|---|---|---|---|---|
| 1 | 🟡 观察 | redball4wiki | `lib/adsterra-zones.ts` | 配置/运营 | 两个广告位仍为空（`check-ad-slots.mjs` exit 1：zone global/SocialBar 无广告 ID、zone guide/NativeBanner 无广告 ID）。按任务红线未改该文件；广告位由人工在飞书「站点台账(人工)」填后 20:00 `sync-ledger-manual.mjs` 自动回填并部署 | 主 Agent 跟踪人工填飞书广告位；回填后复跑 `node scripts/check-ad-slots.mjs redball4wiki --live` |
| 2 | 🟡 观察 | redball4wiki | 线上静态页 | SEO WARN | `seo-check --live` 报 WARN：静态页 title 长度（`/` 15 字符、`/guides` 28、`/faq` 74 等 5 条）、静态页无 canonical 4 条、`/guides` description 123、`/faq` description 139、本地 `S-CANONICAL-STATIC` 1 条。均为 WARN，按 2026-10-29 口径 canonical 与 title/description 长度不追；`/faq` 的 description 139 字符仅比 140 下限少 1 字符，属模板元数据口径，不阻断 | 不处理（口径规定） |
| 3 | 🟡 观察 | redball4wiki | `app/faq/page.tsx` | 元数据 | `/faq` 的 metadata description 139 字符（口径 140–160），`seo-check` 记 WARN 非 ERROR。可选项：下一轮统一静态页元数据时补 1 字符 | 可选，不阻断 |
| 4 | 🟢 建议 | redball4wiki | 全文 | 覆盖 | 词表 codes 4 条（cheat/source/html code）与 mods 1 条无官方兑换码/mod 支持，已按 `--no-codes` 不建页，在 `/faq` Q8/Q10 与 `beginner-guide`、`multiplayer-coop` 中短答承接并标 [Unconfirmed] | 保持；等官方公告再开 P1 |
| 5 | 🟢 建议 | redball4wiki | 全文 | 版本口径 | Steam News API 2026-12-15 返回 0 条，无官方 patch notes；文中所有"更新/后续"均写 [Unconfirmed]，无编造更新日期 | 后续有官方公告时补 |

**无 🔴 阻断项。** 未发现虚构内容、构建失败、部署不可达或模板残留。

## 2.1 虚构检测（抽检 + 来源溯源）

| 事实类型 | 站点写法 | 来源/分级 | 判定 |
|---|---|---|---|
| 发售日 | Steam 2026-12-06；原版 2014 移动端 | O1 Steam API/商店 about | ✅ 官方 |
| 价格 | $4.99 USD / ¥19.00 CNY | O1 `cc=us` + 默认区 API | ✅ 官方 |
| 开发/发行 | Red Ball Games（自研自发） | O1 appdetails | ✅ 官方 |
| 平台 | Windows 10 x64 + macOS 15；Linux 无；PS5/主机无 listing | O1 platforms + mac_requirements | ✅ 官方 + [Unconfirmed] |
| 关卡/成就 | 75 handcrafted levels；80 Steam Achievements（全 hidden=false） | O1 + O2 | ✅ 官方 |
| 世界名/Boss 名 | Green Hills / Deep Forest / Box Factory / Lunar Space Station / Mine Cave；Monocle/Sumo/Mecha/Astro/Boulder Cube；Boss 6 HP/机制 | B1 Fandom（文中明确标 Community） | ✅ 社区标注，未冒充官方 |
| Boss 成就与解锁率 | Boss loss 67.0%、Flawless victory 28.7%、Safe moon 61.8%、Brave knight 57.3% 等 | O2 成就页 + O3 全局百分比 API | ✅ 官方 |
| 五星/奖牌阈值 | 3 星/关、铜/银/金 33/66/100% | B1 Fandom（文中标 Community，并注明非官方文档） | ✅ 社区标注 |
| 速通阈值 | 第 7 关 <20s；10/27 各 <25s；33/34/36 各 <15s | O2 官方成就描述原文 | ✅ 官方 |
| 评测数 | 141 user reviews，97% 好评 Very Positive | O1 store HTML（2026-12-15） | ✅ 官方抓取 |
| 下载量 | Steam 页 350M+ downloads vs 官网 150M+ players | O1 + O6，两口径并列记录 | ✅ 官方冲突已显式并列 |
| 旧分卷日期/Episode 4/5 日期 | 2012/2013（Community）；Ep4/5 精确日期冲突 | B1 Fandom + [Unconfirmed] | ✅ 已标注 |
| 多人/联机 | Steam categories 仅 Single-player，无 Co-op/多人/Workshop/Remote Play | O1 categories 逐项列表 | ✅ 官方 |

未发现单机游戏声称有 PvP/联机的虚构模式；未发现编造武器/角色/Boss 数值。

## 2.2 模板残留检测

- 他站游戏名/品牌 grep（SpiritVale / Witchspire / mistfall / aincrad / The Mound / STAGE TOUR / stage tour / stagetour / RedOctane / Kramer / Lumi / GONE 等）：**0 命中**（`grep -v node_modules`）。
- 模板描述残留（cooperative PvE extraction horror / cursed jungle / The Mound community / SpiritVale Studio / published by NACON / Digital Vortex）：**0 命中**。
- `node scripts/check-site-residue.mjs redball4wiki`：`✓ redball4wiki 无模板残留`，exit 0。
- CJK 检查：`content/`、`app/`、`components/`、`lib/` 的 Markdown/TSX/TS 中未发现中文正文；命中仅为模板自带中文开发注释（Footer/sitemap/seo-config/adsterra-zones/ReactMarkdown）与 `lib/seo-config.ts` 文档路径注释，不在渲染内容中。
- 占位符/空数组：`PRIORITY_TIERS` 已填 5 层 + Sources；`FAQ_ITEMS`（首页 6 条 / `/faq` 14 条）已填；无 `S-PLACEHOLDER`；`seo-check` 本地与线上均无 S-PLACEHOLDER。

## 2.3 内部一致性

- 发售日（December 6, 2026 / 6 Dec 2026 / 2026-12-06）、价格（$4.99 / ¥19.00 CNY）、开发商/发行商（Red Ball Games）、关卡数（75）、成就数（80）、语言数（16）、评测（141 条 97% Very Positive）在 8 篇 + 首页 + `/faq` + `/tier-list` 中一致（`grep` 核对）。
- Boss 名与位置（15/30/45/60/75 关）在 `boss-guide`、`walkthrough-guide`、`/tier-list`、`achievements-guide` 中一致；难度分级与 Boss guide 描述一致。
- 系统需求在 `release-date-platforms` 与 `/faq` 一致（Win 10 x64 / 2.0 GHz dual-core / 4 GB / Intel HD / 1 GB；macOS 15 / M1 或 Core M / 4 GB / 500 MB）。
- 成就百分比全站 80 条取自同一份 Steam API 快照（2026-12-15），`achievements-guide` 全表与 `boss-guide`/`gold-medals-time-attack` 抽取值一致。

## 2.4 诚实标注检查

- `[Unconfirmed]` 使用统计：release 8、worlds 13、beginner 4、boss 3、gold-medals 4、walkthrough 3、multiplayer 4、achievements 0（该页均为官方成就原文，无需标注）。覆盖 PS5/主机、Steam Deck、默认键位、每关总星数上限、Episode 4/5 日期、Episode 6、DLC/更新、存档互通、Boss OST、mod、时长等所有未核实项。
- 社区/编辑判断在正文中标注 `[Community]` 或以 "Community sources" 表述；`/tier-list` 明确标 "Editorial ranking — not an official tier list"，未伪造官方排名。
- 无中英混用；无 "In the world of..."/"Whether you're a..." 类空话模板。

## 3. 基建检查

| 项 | 结果 | 证据 |
|---|---|---|
| 本地构建 | ✅ | `cd redball4wiki && pnpm install && pnpm build` → `✓ Compiled successfully`，21/21 静态页生成，8 篇 guide SSG 路径全部生成，无 Error |
| Deploy | ✅ | `./deploy-wiki-site.sh redball4wiki` exit 0；新部署 `https://redball4wiki-2wwtij79u-zhaoq0103s-projects.vercel.app`；生产域名 `https://redball4wiki.vercel.app/` HTTP 200；alias inspect 返回空（已知现象），已按内容级实测 8/8 页 |
| Sitemap | ✅ | 线上 `/sitemap.xml` HTTP 200，16 个 `<url>`，含 8 个 guide slug（release-date-platforms、beginner-guide、boss-guide、walkthrough-guide、worlds-episodes、gold-medals-time-attack、achievements-guide、multiplayer-coop） |
| SEO（本地） | ✅ | `node scripts/seo-check.mjs --site redball4wiki` exit 0，ERROR 0 / WARN 1（仅 `S-CANONICAL-STATIC` 已知项） |
| SEO（线上） | ✅ | `node scripts/seo-check.mjs --site redball4wiki --live --report logs/seo-fix-redball4wiki.md` exit 0，ERROR 0 / WARN 12（L-TITLE-LEN ×5、L-CANONICAL ×4、L-DESC-LEN ×2、S-CANONICAL-STATIC ×1，均 WARN 且属 policy 不追项） |
| 广告位覆盖（渲染层） | ⚠️ | `check-ad-slots.mjs redball4wiki` / `--live` exit 1，仅因 `lib/adsterra-zones.ts` 为空（zone global/guide 无广告 ID）。按任务红线未改；layout 挂 global + PageAdBanner、PageAdBanner 排除 `/guides/*`、GuideLayout 内联 guide 的渲染层模板逻辑保持完整。**待人工在飞书台账填广告位后由 20:00 回填脚本写入并部署** |
| Dashboard 注册 | ✅ | `node scripts/check-dashboard-registry.mjs --site redball4wiki` exit 0（`✓ redball4wiki 已在 dashboard 注册`） |
| GA4 | ✅ | `lib/seo-config.ts` `googleAnalyticsId: 'G-PP9NWV6NNX'`；`components/GoogleAnalytics.tsx` 从 `SITE_CONFIG` 读取（grep 命中） |
| GSC 验证文件 | ✅ | `public/google12f8715471cef7b7.html` 存在且线上 HTTP 200 |
| 残留扫描 | ✅ | `node scripts/check-site-residue.mjs redball4wiki` exit 0 |
| guide lint | ✅ | `node scripts/lint-guides.mjs redball4wiki` exit 0（8 篇全部通过，0 ERROR / 0 WARN） |
| 模板占位 | ✅ | `/tier-list` PRIORITY_TIERS 5 层 + Sources；`/faq` 14 条；首页 FAQ 6 条；无 S-PLACEHOLDER |
| 信任页 | ✅ | privacy / terms / about / contact 均含 Red Ball 4 Wiki、redball4wiki.vercel.app、zhaoq8278@gmail.com（contact/privacy grep 命中）；无 AdSense 声明；`ca-pub` 未注入（googleAdsenseId 为 ''） |
| 广告代码 | ✅ | 未手改 `lib/adsterra-zones.ts`（仍为空模板文件）；未注入 ca-pub |
| 线上可访问性 | ✅ | 用 `dig @1.1.1.1 +short redball4wiki.vercel.app A` + `curl --resolve`：`/` `/faq` `/tier-list` `/guides` `/sitemap.xml` `/robots.txt` `/google12f8715471cef7b7.html` 均 200；`/ads.txt` 404（模板未内置，近期新站 stagetourwiki 同样无此文件，非本任务缺陷） |

### 线上 8 篇内容级验证（2026-12-15）

| slug | HTTP | `<h1>` 数 | canonical | 线上 `<title>` |
|---|---|---|---|---|
| release-date-platforms | 200 | 1 | 1 | Red Ball 4 Release Date, Price, Platforms and PC Specs · Red Ball 4 Wiki |
| beginner-guide | 200 | 1 | 1 | Red Ball 4 Beginner Guide: Controls, Tips and First Steps · Red Ball 4 Wiki |
| boss-guide | 200 | 1 | 1 | Red Ball 4 All Bosses: Names, Levels and How to Beat Them · Red Ball 4 Wiki |
| walkthrough-guide | 200 | 1 | 1 | Red Ball 4 Walkthrough: All 75 Levels, Worlds and Tips · Red Ball 4 Wiki |
| worlds-episodes | 200 | 1 | 1 | Red Ball 4 Worlds, Episodes and Volumes Explained · Red Ball 4 Wiki |
| gold-medals-time-attack | 200 | 1 | 1 | Red Ball 4 Gold Medals, Gold Clocks and Time Attack Guide · Red Ball 4 Wiki |
| achievements-guide | 200 | 1 | 1 | Red Ball 4 Achievements Guide: All 80 Steam Achievements · Red Ball 4 Wiki |
| multiplayer-coop | 200 | 1 | 1 | Red Ball 4 Multiplayer and Co-op: Single-Player Only Facts · Red Ball 4 Wiki |

首页 `/`、`/faq`、`/tier-list` 均 HTTP 200、H1=1；首页含 "When did Red Ball 4 release on Steam?" 5 次与 "75 handcrafted levels"；`/faq` 含 "Steam Deck verified"、"Does Red Ball 4 have codes or cheats"、"Episode 6 or Volume 7"；`/tier-list` 含 "Editorial ranking"、"World Comparison Table"、"Mine Cave / Boulder Cube"。

## QA 结论

**QA 结果: ✅ PASS（8/8 篇上线，0 🔴 阻断，0 P0/P1 内容问题）**
遗留运营项：广告位 zone 待人工在飞书人工台账填写（不是代码缺陷，按红线不可代改 `lib/adsterra-zones.ts`）；静态页 title/canonical/description 长度 WARN 按既有政策不追。
