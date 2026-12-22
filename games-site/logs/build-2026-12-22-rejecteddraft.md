# BUILD-2026-12-22-rejecteddraft — 建站记录

- 任务：BUILD-2026-12-22-rejecteddraftwiki（2026-12-22 21:00 轮）
- 日期：2026-12-22
- 站点目录：`rejecteddraftwiki/`
- 域名：`https://rejecteddraftwiki.vercel.app`
- 游戏：**Rejected Draft**（Steam appid 4574820），开发商 **Kuzzi**（solo developer）、发行商 **KuzziGames**，Steam Early Access **2026-11-11**（6:00 AM PST），long-form incremental autobattler
- 版本基准：**Early Access (December 2026)**（官方公告未给当前 EA 版本号；12-08 公告仅说 25 天内 12 次更新；社区记录为 web v0.9773 / Steam EA，正文不写具体版本号）
- 关键词报告：`keyword-results/rejecteddraft.md`（2026-12-20 采集：原始建议 185 / 去重 115 / 有效词条 40 / 独立词 40 / 近重复变体 0 / 噪声率 65.2% / 品牌锚定率 34.8% / 请求失败 0）
- 前置产物：`keyword-results/rejecteddraft-matrix.md`、`keyword-results/rejecteddraft-sources.md`

## 1. 候选证据与三道闸

- `logs/daily-scan-2026-12-22.md` 建站队列 #2：Rejected Draft（appid 4574820，B 池 in-ea，2026-11-11，D+40，365 评测，独立词 40，攻略型词 15，P=1）。
- 闸 1 需求：独立词 40 ≥ 20，攻略型词 15 ≥ 15 — 通过。
- 闸 2 竞争：`P_eff = 1 < 3`（domain probe rejecteddraft.wiki 24 urls 计 1；SERP 无专属 wiki，仅 tposegaming / howtovideogame / enhypenescape 单篇）— 通过。
- 闸 3 内容可写：Steam 商店页（About This Game + EA Q&A）+ 5 条官方公告 + 开发者 Steam 讨论区回复 + KuzziGames 官网 + 独立 wiki / 社区指南 / Steam 评测与讨论，可填满 8 页且每页 ≥2 源含 ≥1 官方 — 通过。
- 生命周期：长期候选（在营 EA、模拟/经营/沙盒、Build/深度有技能树与 60+ 战斗属性；主 Agent 已人工判 «Build/职业/卡组深度» 符合绿灯）。
- 站目录预检：`ls -d rejecteddraftwiki` 初始不存在。
- 简报前提核验：Steam appdetails 的 `developers` = **["Kuzzi"]**、`publishers` = **["KuzziGames"]**（简报记 "KuzziGames/Kuzzi"，方向相反；正文按 appdetails 写 developer Kuzzi / publisher KuzziGames）。

## 2. 事实基准（Steam appdetails / 商店页，2026-12-22 抓取）

- `name` Rejected Draft；`steam_appid` 4574820；`type` game；`is_free` false；`coming_soon` false。
- `developers` ["Kuzzi"]；`publishers` ["KuzziGames"]；`website` https://kuzzigames.com/。
- `release_date` **Nov 11, 2026**；genres: Casual, Indie, RPG, Simulation, Strategy, **Early Access**。
- `price_overview`（US）：initial **$12.99**、final **$10.39**、discount **20%**（商店页：SPECIAL PROMOTION ends 4 January）；2026-10-29 公告：基础价 $12.99，首发 **24%** 折扣到 **Nov 24**；rejecteddraft.org 记 11-15 折后 $9.87。
- `platforms` Windows / macOS / Linux；`supported_languages` **11 种**（English, German, Japanese, Polish, Russian, Simplified Chinese, Korean, Spanish - Latin America, French, Portuguese - Brazil, Italian）。
- `categories`：Single-player、Steam Achievements、Adjustable Text Size、Camera Comfort、Color Alternatives、contrast controls、Custom Volume Controls、Mouse Only Option、Playable at Your Own Pace、Playable without Timed Input、Save Anytime、Touch Only Option、Steam Cloud、Steam Leaderboards、Family Sharing（**无 Multi-player/Co-op/Workshop**）。
- `recommendations.total` **365**；商店页 HTML：All Reviews **73% / 365 Mostly Positive**，近 30 天 **67% / 149 Mixed**。
- `demos` / `dlc`: [4762480]（Demo 独立 appid，ISteamNews count **0**）。
- 配置：Win 7+ / 1.1GHz / 2GB / WebGL integrated / 1GB，推荐 2GHz / 4GB；macOS 10.15+ / Metal；Linux Ubuntu 20.04 LTS / OpenGL 3.0+。
- EA Q&A：当前内容 500+ 小时；EA 预计 2–3 个月；1.0 目前不打算涨价；Discord 6,000+ 成员；Steam 初期上限 100 成就、余下后续补加；无 microtransactions/paid boosts/premium currency；50 leaderboards 无付费优势。
- 官方公告（ISteamNews 全量 5 条）：10-16 开发更新（solo dev、scope、5,000 小时、1M+ 小时）；10-29 发售日/价格/折扣/Demo 100+ 小时；11-04 Reincarnation/Brushes/Cards/成就与排行榜/web 与 Steam 独立游戏/Demo 存档可带至 1e51 QE/IJUSTWANTADECENTBRUSH；11-24 Defies Description Award 提名；12-08 25 天 10,000+ 玩家、median ~100h、avg 160h、2,000 人 >330h、1.75M 小时、12 次更新、最终 5 Universes + 结局 1.0 前免费加入、休更到 1 月、离线进度继续、4 个圣诞码。
- 开发者讨论区（Kuzzi）：7 个 secret codes 全清单及奖励；11-16 回复 PR-1/PR-3/PR-5 平衡与 enhanced medals 讨论。

## 3. 关键词依据（与矩阵对应）

- 词库簇（40 独立词）：Codes（4）→ `rejected-draft-codes`；Guide/Beginner（10）→ `beginner-guide`、`redraw-guide`、`feat-medals-guide`、`automation-idle-guide`；Info（7）→ `release-date-platforms` + `/faq`；Other（18）→ `feat-medals-guide`、`feng-shui-medals`、`unscramble-guide`、`/faq`（dev password/cheats 并入 FAQ）。
- 噪声/撞名（75 条：体育选秀 draft、求职拒信、draft king、dream college、rejection codes 等）不建页；`/faq` 明确本站只覆盖 Steam appid 4574820。
- 矩阵：`keyword-results/rejecteddraft-matrix.md`（7 组 MECE：Secret Codes / Onboarding & Core Loop / Prestige & Progression / Feats & Achievements / Automation & Idle / Glossary & Unscramble / Release, Price & FAQ；P0 9 行 = 8 guide + `/faq`；`/tier-list` 路由单列，因词库 `tier list` 后缀返回 0）。
- `node scripts/keyword-coverage.mjs --slug rejecteddraft --check` → **exit 0，P0 9/9 = 100%**，矩阵外 0。

## 4. 页面矩阵（8 篇 guide + 2 个路由）

| slug / 路由 | 搜索意图 | 页型 | 词数 | 非文字元素 | title / desc 字符 |
|---|---|---|---:|---|---|
| `/guides/rejected-draft-codes` | 全部公开 secret codes、奖励、条件、兑换位置、冲突码 | codes | 1,352 | SVG `codes-redeem-flow.svg` + 4 表 | 57 / 145 |
| `/guides/beginner-guide` | 新手前几小时：Gallery 循环、前 3 卡、递减/逃跑、商店 NEW、首次 Redraw、自动化、常见错误 | beginner | 1,467 | SVG `beginner-loop.svg` + 3 表 | 54 / 158 |
| `/guides/redraw-guide` | Redraw 时机/首次 1,000 QE/softcap/重置保留/Archive/Reincarnation/更新表 | boss-or-mechanic | 1,365 | SVG `redraw-loop.svg` + 4 表 | 59 / 154 |
| `/guides/feat-medals-guide` | Feat Mult 公式/强化规则/7 分类/Medal X-Ray/True Feats/Artist 条件/208 成就 | boss-or-mechanic | 1,498 | SVG `feat-mult-flow.svg` + 5 表 | 53 / 149 |
| `/guides/feng-shui-medals` | 11 个 Feng Shui Gallery 相邻组合/署名条件/未触发排查 | boss-or-mechanic | 1,365 | SVG `feng-shui-gallery.svg` + 2 表 | 54 / 157 |
| `/guides/automation-idle-guide` | 自动化工具位置/Portfolio/升级开关/Battle Speedup/离线/Showdown/设置项 | boss-or-mechanic | 1,340 | SVG `automation-stack.svg` + 1 表 | 56 / 156 |
| `/guides/unscramble-guide` | Unscramble 机制/词长表/Name Drop/Planned Reunion/guarantee/索引 208/232 | boss-or-mechanic | 1,363 | SVG `unscramble-flow.svg` + 2 表 | 60 / 147 |
| `/guides/release-date-platforms` | 发售日/价格/平台/配置/语言/Demo vs Web/EA 计划/评测/联机/速答 | faq | 1,432 | SVG `release-timeline.svg` + 4 表 | 54 / 152 |
| `/faq`（app/faq/page.tsx） | 购买前与常见 14 条问答（JSON-LD FAQPage） | faq | — | FAQ 组件 + 结构化数据 | 54 / 149（代码字段） |
| `/tier-list`（app/tier-list/page.tsx） | 编辑视角早期优先顺序（S/A/B/C 4 层 + What Changes + Sources + Update Log） | tier-list | — | 4 层 tier 展示 + Sources 区 | 56 / 149（代码字段） |

- 合计 guide 正文词数：**11,182**（单篇 1,340–1,498，全部 ≥1,200；总 ≥8,000）。
- 每篇正文 1 个 markdown H1、首段 48–58 词、≥1 表或 SVG + 5–9 条站内 `/guides/` 内链、sources 6–9 条且 ≥2 条 `tier: Official`；`related` 均为块状数组。
- 8 张原创 SVG 存于 `rejecteddraftwiki/public/images/`（codes-redeem-flow、beginner-loop、redraw-loop、feat-mult-flow、feng-shui-gallery、automation-stack、unscramble-flow、release-timeline），全部英文标注 + `<title>/<desc>` + 正文 alt + 图注，xmllint 全部通过；未使用竞品截图或 AI 生成假游戏画面。
- 模板页面已替换为新游戏内容：首页 `app/page.tsx` 6 条 FAQ_ITEMS + 3 条 QUICK_LINKS（指向 beginner-guide / rejected-draft-codes / /faq）；`app/faq/page.tsx` 14 条 FAQ；`app/tier-list/page.tsx` 4 层 PRIORITY_TIERS + 6 条 Sources；`lib/metadata.ts` keywords 更新（去 boss guide，加 secret codes/redraw guide/feat medals/feng shui/automation）；`app/guides/page.tsx` description 与 `app/about/page.tsx` 文案已贴合本站。

## 5. 使用的来源（URL + 抓取日期 2026-12-22）

官方（A 级，O1–O6）：
- O1 Steam appdetails API：https://store.steampowered.com/api/appdetails?appids=4574820&l=english&cc=us ；商店页 HTML：https://store.steampowered.com/app/4574820/ （About This Game、EA Q&A、评测汇总、tags、促销）
- O2 Demo appid 4762480：`https://store.steampowered.com/api/appdetails?appids=4762480&l=english&cc=us` ；其新闻 `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=4762480&count=60&maxlength=0&format=json`（0 条）
- O3 Steam News API（appid 4574820 全量 5 条）：`https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=4574820&count=60&maxlength=0&format=json`
  - 关键公告 gid：1851095567589949（12-08）、1849827110444963（11-24）、1848557880481178（11-04）、1847920302233366（10-29）、1846651706680239（10-16）；规范链接 `https://store.steampowered.com/news/app/4574820/view/<gid>`
- O4 开发者讨论区回复：https://steamcommunity.com/app/4574820/discussions/0/568176845289380449/ （Kuzzi 贴 7 码清单）
- O5 开发者官网：https://kuzzigames.com/ （incremental autobattler、web 免费、Steam 售卖的说明、Discord / r/RejectedDraft 链接）
- O6 其他开发者参与讨论：https://steamcommunity.com/app/4574820/discussions/0/568177389832564036/ （PR-1/PR-3/PR-5 enhanced medals）、https://steamcommunity.com/app/4574820/discussions/0/568177389832568042/ （Showdown Practice）

社区（B 级，B1–B9）：
- B1 rejecteddraft.wiki：/info/secret-codes、/tips/when-to-redraw、/tips/priority、/tips/stuck、/sketches/sketch-names、/feats/true-feats、/feats/achievements、/feats/feat-medals、/info/save-transfer、/info/leaderboards、/progression/quintessence、/progression/masterpiece、/progression/reincarnation
- B2 rejecteddraft.org：/、/codes/、/feat-medals/、/tier-list/、/progression/
- B3 howtovideogame.com：/rejected-draft-feat-medals/、/rejected-draft-when-to-redraw/
- B4 gamehandbooks.com：/rejected-draft/guides/feng-shui/、/feat-medals/、/automation-controls/、/reincarnation/、/showdown-practice/
- B5 Steam 用户评测：https://steamcommunity.com/app/4574820/reviews/?browsefilter=toprated&l=english （Galaus 629.5h、Eunoshin 23.6h、Syraniss 759.9h 等）
- B6 Steam 讨论区 9 帖（secret code、feng shui、brush 设置、Showdown、11/16 feedback、PA-N307 等）
- B7 questhub.uk/guides/rejected-draft；B8 grindnstrat.com/rejected-draft-beginner-guide/；B9 enhypenescape.net/games/rejected-draft

完整摘录与冲突/缺口清单见 `keyword-results/rejecteddraft-sources.md`。保存的冲突（正文均并列标注、不二选一）：PARAGONCARDPLEASE 条件（client 5 universes vs wiki 无）、TGIFTIMETOGRIND Friday、Redraw 保留项（wiki 一句话 vs rejecteddraft.org/QuestHub 表）、Feat Medals 209 vs Steam 208 / True Feats 56 vs 58、Glossary 倍率（遭遇+解词 vs 首胜）、rejecteddraft.org header 211 vs 正文 208（未采用 211）。

## 6. 命令与退出码

| 步骤 | 命令 | 退出码 | 结果 |
|---|---|---:|---|
| 生成站点 + GA4 | `node scripts/new-site.mjs --slug rejecteddraft --name "Rejected Draft" --developer "Kuzzi" --publisher "KuzziGames" --release-date 2026-11-11 --steam-id 4574820 --domain rejecteddraftwiki.vercel.app --dir rejecteddraftwiki --description "..." --genre-line "..."` | 0（站点生成成功） | GA4 首次调用报 code 7（服务账号非账号级编辑者，瞬时权限错误），已立即重试成功 |
| GA4 补跑/重试 | `node scripts/ga4-create-property.mjs --name "Rejected Draft Wiki" --dir rejecteddraftwiki --siteurl rejecteddraftwiki.vercel.app` | 0 | propertyId **571351920** / measurementId **G-1VVZPPW2JW**；写 `lib/seo-config.ts` + `dashboard/lib/sites.ts` + 飞书人工表补行；`logs/new-site-ga4.json` 写入 |
| Dashboard 注册 | `node scripts/check-dashboard-registry.mjs --site rejecteddraftwiki` | 0 | ✓ rejecteddraftwiki 已在 dashboard 注册 |
| Guide lint | `node scripts/lint-guides.mjs rejecteddraftwiki --changed` | 0 | 8 篇，0 ERROR / 0 WARN |
| 模板残留 | `node scripts/check-site-residue.mjs rejecteddraftwiki` | 0 | ✓ 无模板残留 |
| SEO 本地 | `node scripts/seo-check.mjs --site rejecteddraftwiki` | 0 | ERROR 0 / WARN 1（S-CANONICAL-STATIC 已知缺口） |
| 矩阵覆盖 | `node scripts/keyword-coverage.mjs --slug rejecteddraft --check` | 0 | P0 9/9 100% |
| 依赖安装 | `cd rejecteddraftwiki && pnpm install` | 0 | pnpm v12.15.0，Done in 1.2s |
| 构建 | `cd rejecteddraftwiki && pnpm build` | 0 | ✓ Compiled successfully；21/21 静态页；路由 `/` `/faq` `/tier-list` `/guides` `/guides/[slug]`(8) `/sitemap.xml` `/robots.txt` + 信任页 |
| Vercel link | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" vercel link --yes --project rejecteddraftwiki --scope team_Mwrd2QP7hPgKN6pawiY5tOCm` | 0 | 创建项目 + `.vercel/project.json` + `.env.local` |
| 部署 #1 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh rejecteddraftwiki` | 0 | 新部署 `rejecteddraftwiki-ft04k366u-...`，dpl_7j3vMBhgXM7yWjnKqBsqF6WYffAB，alias ● Ready；deploy-log ok |
| 部署 #2（修正措辞后） | 同上 | 0 | 新部署 `rejecteddraftwiki-mmwbp63cp-...`，dpl_9VyPvk2uNQSQsbCGEYSrLmRr21fc，alias ● Ready；deploy-log ok |
| SEO 线上 | `node scripts/seo-check.mjs --site rejecteddraftwiki --live --report logs/seo-fix-rejecteddraftwiki.md` | 0 | ERROR 0 / WARN 10（L-TITLE-LEN×5、L-CANONICAL×4、S-CANONICAL-STATIC×1，均暂不处理项）；报告已写 |
| 广告位（线上） | `node scripts/check-ad-slots.mjs rejecteddraftwiki --live` | 1 | 预期失败：`zone global/SocialBar 无广告 ID`、`zone guide/NativeBanner 无广告 ID`（新站 zones 空，待飞书人工填；未改 zones） |
| 新站体检 | `node scripts/check-new-sites.mjs --site rejecteddraftwiki` | 0 | 线上 200 / sitemap 16 / H1 1 / GA4 有 / 广告位 缺 / 看板 有（本地注册）/ 看板线上 未生效 / GSC 有（验证文件）/ SEO 0 ERROR |
| STATS 更新 | `node scripts/update-stats.mjs` | 0 | ✅ 121 sites, 1755 guides；新增 rejecteddraftwiki 行（8 篇） |

## 7. 部署与线上复验结果（2026-12-22）

- DNS：`dig +short @1.1.1.1 rejecteddraftwiki.vercel.app` → `64.29.17.3`、`216.198.79.3`（后续 216.198.79.67 等），全部用 `curl --resolve`。
- 生产 alias（`vercel inspect rejecteddraftwiki.vercel.app`）：最终指向 deployment `dpl_9VyPvk2uNQSQsbCGEYSrLmRr21fc`（`rejecteddraftwiki-mmwbp63cp-zhaoq0103s-projects.vercel.app`），status ● Ready，Aliases 含 `https://rejecteddraftwiki.vercel.app` 与 `https://rejecteddraftwiki-zhaoq0103s-projects.vercel.app`。
- `logs/deploy-log.jsonl` 两行（均为 status ok）：
  - `{"ts":"2026-12-22T21:15:56+0800","site":"rejecteddraftwiki","commit":"bf83866d","status":"ok","url":"https://rejecteddraftwiki.vercel.app"}`
  - `{"ts":"2026-12-22T21:22:39+0800","site":"rejecteddraftwiki","commit":"f8e81466","status":"ok","url":"https://rejecteddraftwiki.vercel.app"}`
- 逐页 HTTP/H1：`/` 200 h1=1（GA4 `G-1VVZPPW2JW` 在页面）；`/faq` 200 h1=1；`/tier-list` 200 h1=1；`/guides` 200 h1=1；`/about`、`/contact`、`/privacy`、`/terms` 各 200 h1=1；8 篇攻略全部 200 h1=1；未知路径 `/__missing_xyz` 404 h1=1（真 404）。
- 静态资源：`/sitemap.xml` 200（**16 条 loc**：首页、`/guides`、`/faq`、`/tier-list`、`/about`、`/privacy`、`/terms`、`/contact` + 8 篇攻略）；`/robots.txt` 200（`Allow: /`，`Sitemap: https://rejecteddraftwiki.vercel.app/sitemap.xml`）；`/google12f8715471cef7b7.html` 200；`/icon.png` 200；8 张 `/images/*.svg` 全部 200。
- 内容级验证：8 篇攻略逐页 grep 关键小节文本全部命中（IJUSTWANTADECENTBRUSH / Stick Man / Masterpiece Archive / Feat Medal Base / Workspace Disaster / Auto-Challenge / Solve Name / 1e51 Quintessence）；`/faq` grep "When did Rejected Draft release?" + `FAQPage` JSON-LD；`/tier-list` grep "Rejected Draft Priority Tier List" + "Redraw early"；攻略页 canonical 指向自身、JSON-LD 6 块、SVG `<img alt=...>` 完整；修正后的 codes/feng-shui 文案已在线上生效。
- `logs/seo-fix-rejecteddraftwiki.md`：ERROR 0 / WARN 10（均为已知不处理项：静态页 canonical 与线上 title 长度）。

## 8. 配置与台账状态

- **GA4**：propertyId **571351920** / measurementId **G-1VVZPPW2JW**；`lib/seo-config.ts` 的 `googleAnalyticsId` 已写入（由脚本自动写，未手改）；`dashboard/lib/sites.ts` 已注册（`check-dashboard-registry` exit 0）；飞书「站点台账(人工)2026-12」已由脚本补 `rejecteddraftwiki` 行（站点 + GA4 两列）。
- **GSC**：模板验证文件 `public/google12f8715471cef7b7.html` 在线 200；GSC 账号尚未建属性/验证（待人工或主 Agent 按 profile 7 流程处理），之后 `gsc-submit-sitemaps.mjs` 自动提交 sitemap。
- **广告位**：`lib/adsterra-zones.ts` 保持模板空值（未手改）；待人工在飞书填两个广告位代码，20:00 `sync-ledger-manual.mjs` 回填+部署。`check-ad-slots --live` exit 1 属预期。
- **看板线上**：本地已注册；dashboard 需主 Agent commit + push 后线上才生效（`check-new-sites` 报「看板本地已注册但线上未生效」）。
- **图标**：`public/icon.png` 仍为模板图标。
- **未手改**：`lib/seo-config.ts`（仅 new-site/ga4 脚本写）、`lib/adsterra-zones.ts`、`keyword-results/CANDIDATE-POOL.md`、`keyword-results/rejecteddraft.md`、其他站点目录。

## 9. QA 快速结论（docs/agents/05 + 06）

**QA 结论：PASS（附人工待办）** — 详见 `logs/qa-build-rejecteddraftwiki-2026-12-22.md`

- Residue：✅ Clean（`check-site-residue` exit 0；无 `{{UPPER_SNAKE}}`、无模板源站身份、无他站游戏名/域名、无 Hugo shortcode、无中文标记）。
- 事实/编造核查（8/8 篇全量 + `/faq` + `/tier-list` 对照 O1–O6 / B1–B9）：所有数值/具名实体均可落到来源；官方未公布的 Steam Deck/CCU/DevTools password/充能速率等标 `[Unconfirmed]`；社区数字标 Community；冲突项并列披露。复核中删改 4 处无来源/不够精确的措辞。
- 格式：8 篇 title 53–60、desc 145–158、H1=1、首段 48–58 词、词数 1,340–1,498、内链 4–7 条、sources 6–9 条（Official 2–5）、8 张 SVG；`related` 块状数组。
- 基建：build exit 0；deploy exit 0；线上全部 200/H1=1、sitemap 16 条、真 404；SEO `--live` exit 0；dashboard 本地注册 exit 0；ad-slots 空 zone 预期 exit 1。

## 10. 待人工 / 待主 Agent 事项

1. **Git 提交**：本任务按约束未执行 `git add` / `git commit` / `git push`；新增文件：`rejecteddraftwiki/`、`keyword-results/rejecteddraft-matrix.md`、`keyword-results/rejecteddraft-sources.md`、`logs/seo-fix-rejecteddraftwiki.md`、`logs/build-2026-12-22-rejecteddraft.md`、`logs/qa-build-rejecteddraftwiki-2026-12-22.md`；脚本自动写：`.agent/ga4-ids.json`、`dashboard/lib/sites.ts`、`logs/deploy-log.jsonl`、`logs/new-site-ga4.json`、`STATS-游戏站点统计.md`。注：`public/` 资源受全局 `~/.gitignore_global` 的 `Public/` 规则影响，commit 时需 `git add -f rejecteddraftwiki/public/`（含 8 张 SVG + icon + google html）。`rejecteddraftwiki/.env.local` 是 `vercel link` 生成的本地文件（gitignored），勿提交。
2. **广告位（人工）**：在飞书「站点台账(人工)2026-12」的 `rejecteddraftwiki` 行填写两个广告位代码；`check-ad-slots.mjs` 目前 exit 1 属预期。MUST NOT 手改 `lib/adsterra-zones.ts`。
3. **GSC（人工/主 Agent）**：在 GSC 账号（zhaoq8278@gmail.com，ego profile 7）为 `https://rejecteddraftwiki.vercel.app` 建属性并验证（验证文件已在线 200），随后 `gsc-submit-sitemaps.mjs` 自动提交 sitemap。
4. **Dashboard 线上生效**：`dashboard/lib/sites.ts` 已本地注册；需 coordinator 提交并推送，Dashboard 部署后 `/api/traffic` 才会出现新站。
5. **图标**：`public/icon.png` 仍为模板图，建议后续换官方风格图标。
6. **SEO WARN（不阻塞，按 2026-10-29 决定不处理）**：静态页 canonical 缺口；title/description 长度 WARN（含模板后缀导致的线上 title 长度）；`seo-check --live` exit 0。

## 11. 未解决 / 说明

- **GA4 首次失败**：`new-site.mjs` 调 `ga4-create-property.mjs` 首次返回 code 7（服务账号不是 GA4 账号级编辑者），立即重跑同一命令成功建出 propertyId 571351920；属瞬时/权限抖动，已记入日志供主 Agent 观察后续是否复现。
- **deploy-wiki-site.sh 别名检查**：两次部署脚本内 `vercel inspect` 均打印「取不到生产别名」（与参考站同样现象），但手工 `vercel inspect` 复核 aliases 正确、部署 Ready、线上内容级验证全部通过；`deploy-log.jsonl` status ok。按规则记录，不改脚本。
- **Steam 新闻规范 URL 抽检**：本机抓取时 `store.steampowered.com/news/app/4574820/view/<gid>` 直连超时（本机到 Steam store 网络问题），gid 来自官方 ISteamNews API 返回字段，链接格式与既有站（glorytotheheroeswiki）一致，未见死链迹象。
- **版本号**：官方公告未公布当前 EA patch 号，站内 version 统一写 `Early Access (December 2026)`，避免引用未经官方确认的版本号。
- 未编辑 `logs/expand-daily.json`、`keyword-results/CANDIDATE-POOL.md`、`keyword-results/rejecteddraft.md`、`lib/adsterra-zones.ts`、`lib/seo-config.ts`（仅由 new-site/ga4 脚本按允许路径写入 seo-config）。
