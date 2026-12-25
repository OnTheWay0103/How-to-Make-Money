# BUILD-2026-12-25-quadrillioncarrotswiki — 建站记录

- 任务：BUILD-2026-12-25-quadrillioncarrotswiki（2026-12-25 21:00 轮 建站队列 #1）
- 日期：2026-12-25
- 站点目录：`quadrillioncarrotswiki/`
- 域名：`https://quadrillioncarrotswiki.vercel.app`
- 游戏：**Quadrillion Carrots**（Steam appid 5152560），开发商 **TryMyGames**，发行商 **Own It Interactive**，2026-12-03 发售（Steam：Windows + Linux；官方公告称 Steam 与 PS5 同日），第一人称增量/收集类收割游戏（Casual / Indie / Simulation；用户 tag Incremental / Collectathon / First-Person / Cleaning），**单人**，**$5.99 USD**，Steam Deck & Steam Machine Verified（11-30），13 种语言，32 个 Steam 成就
- 版本基准：**2026-12-18「Quadrillion Carrots Update Out Now!」**（最新）；12-12 免费扩展（新岛 + 新结局）；12-04 首日补丁；游戏公告不印版本号，正文一律写日期
- 关键词报告：`keyword-results/quadrillioncarrots.md`（2026-12-25 采集：原始建议 344 / 去重 239 / 有效词条 180 / 独立词 176 / 近重复变体 4 / 噪声率 24.7% / 品牌锚定率 75.3% / 34 次请求失败 0）
- 前置产物：`keyword-results/quadrillioncarrots-matrix.md`、`keyword-results/quadrillioncarrots-sources.md`

## 1. 候选证据与三道闸

- `logs/daily-scan-2026-12-25.json` 建站队列 `#1 Quadrillion Carrots`（appid 5152560，C 池 D+21，2026-12-03，1,446 评测，独立词 176，攻略型 69，guideShare 38.3%，P_eff=1）。本轮建 #1。
- 闸 1 需求：独立词 176 ≥ 20，攻略型 69 ≥ 15 — 通过。
- 闸 2 竞争：探测 `quadrillioncarrots.wiki` 000 不可读、`quadrillioncarrots.wiki.gg` 401 不可读、`quadrillioncarrotswiki.com` 200（56 URL，厚站 1，67 天）→ 探测 1；SERP 复核另见 `quadrillioncarrotswiki.wiki`（33 URL，多页 wiki 薄站）、`quadcarrots.wiki`（大型多语言 wiki，data-mined 表）、`whisperofthehouse.com`（单页 walkthrough）、`showgamer.com`、`tposegaming.com`（403）→ 主 Agent 复核 P_eff < 3 — 通过（本轮按 brief 简报记为 2.5 < 3）。
- 闸 3 内容可写：官方源 O1–O5（Steam appdetails + 商店页 HTML、Steam News 14 条 10-19→12-18、Steam 成就页 32 条 + 全球完成率 API）+ 社区源 C1–C5（quadcarrots.wiki 18 页全抓、whisperofthehouse.com、quadrillioncarrotswiki.wiki sitemap、Steam 社区指南列表 19 条、quadrillioncarrotswiki.com sources 页）可填满 8 页且每页 ≥2 源含 ≥1 官方 — 通过。
- 生命周期：daily-scan 判「未定」（green: 模拟/经营/沙盒；red: 无多人/无工坊；unchecked: 更新频率、Build/职业深度、评测集中度）；`lifecycle.newsDays=6`、`dlc=1`（免费扩展 12-12）、`multiplayer=false`、`workshop=false` — 建站时实测：21 天内 4 次更新（12-04 / 12-12 / 12-18 + 发售），免费扩展加新岛和新结局，无多人、无工坊。绿灯统计 ≥2（模拟类 + 近期更新/DLC），红灯「无多人/无工坊」。**周期候选**倾向（纯单机、无多人/工坊、$5.99 小体量、首月评测集中），D+60 按 GSC 留存复核；首批 8 页按 P0 照建。
- 站目录预检：`ls -d quadrillioncarrotswiki` 初始不存在。
- **简报前提与官方源核验**：`developers` = ["TryMyGames"]、`publishers` = ["Own It Interactive"]；`release_date` Dec 3, 2026；`price_overview` 599 / 599 / 0 → **$5.99**（12-25 抓取无折扣）；`platforms` Windows true / mac false / **linux true**；`categories` 仅 **Single-player**（无多人）；`achievements.total` **32**（0 hidden）；`supported_languages` **13 种**；Steam 评测 **Very Positive — 89% of 1,468**（英语语言；商店页内嵌 summary 全局 3,187 条 / 2,944 好评；`recommendations.total` 3,185）；**评测数 1,468 而非 daily-scan 的 1,446**（不同时刻抓取）；**PS5**：官方 10-28 公告「launching on December 3 on Steam and PS5」，Steam appdetails 不含 PS5（简报未提 PS5 — 已按官方公告写入，PS5 价格 $6.99 标 [Community]）；**游戏内「safe code」是 Barn 保险箱谜题（社区数据挖掘），不是兑换码** → `--no-codes` 建站、建 `safe-code-guide` 页型 codes、不建兑换码页。

## 2. 事实基准（Steam appdetails / 商店页 / 新闻 / 成就页 / 完成率 API，2026-12-25 抓取）

- `name` Quadrillion Carrots；`steam_appid` 5152560；`type` game；`is_free` false；`coming_soon` false。
- `developers` ["TryMyGames"]；`publishers` ["Own It Interactive"]；`website` null。
- `release_date` **Dec 3, 2026**；`genres`: Casual, Indie, Simulation。
- `price_overview`（US）：initial 599 / final 599 / discount 0 → **$5.99**。
- `platforms`: Windows true / mac false / linux true；`categories`: Single-player, Steam Achievements, Adjustable Text Size, Camera Comfort, Custom Volume Controls, Playable at Your Own Pace, Playable without Timed Input, DualShock/DualSense Controller Support, Save Anytime, Stereo Sound, **Partial Controller Support**, **Steam Cloud**, Family Sharing（无多人 / 无 Workshop）。
- `supported_languages` **13**（English, French, Italian, German, Spanish - Spain, Japanese, Korean, Polish, Portuguese - Brazil, Russian, Simplified Chinese, Turkish, Ukrainian）。
- `recommendations.total` 3,185；商店页 HTML `All Reviews: Very Positive (89% of 1,468)`；全局 summary 3,187 / 2,944 好 评；`filter_options` 3,048 好评 / 249 差评 / 110 非 Steam 购买。
- `achievements.total` **32**（highlighted 10）。
- About the Game：双手起家 → pitchfork / rake / vacuum / grenade launcher 四个工具 → helper robots（pull / collect / transport packed boxes）→ zones connected to a central hub，clear a field to earn a key → every field offers a unique bonus, clear a field completely → bonus global；Key Features 含 Catch rare Mandrakes and solve the mystery、Watch out for explosive carrots。
- `pc_requirements` Min：Win 10 64-bit+, AMD R5 1600, 8 GB, GTX 1050, DX 11, 5 GB；Rec：R5 3600X, 16 GB, RTX 2060, 5 GB。
- popular tags：Incremental, Collectathon, First-Person, Cleaning, Relaxing, Simulation, Casual, Physics, Automation, Cozy。
- **Steam News 14 条（10-19 → 12-18）**：12-18 Update（AMD FSR、hold/toggle sprint、controller vibration、knocked-out robots flash red + SOS、robots failing to collect fix、auto save recovery、boss fight collision/health bar、zone fireworks）；12-12 Free Expansion（new island、new opening cutscene + alternate ending、new map layer、flying collectors pick carrots from lamp posts、robots no longer summoned inside walls、damaged robots reactivate free、skip cutscenes、hauler nearest sell point、plucker avoid each other）；12-04 Day One Patch（Unstuck button、reward for all targets、Z/X map levels、gates between two locked areas no longer consume keys、Replant lever recovers Mandrakes、reduced Sell Point radius cost、removed final Carrot Price upgrade）；12-04 Now Available；12-01 50,000 wishlists；11-30 Steam Deck & Steam Machine Verified；11-04 25,000 wishlists；10-29 Gameplay Improvements（selling points 30 s auto-pull、Pitchfork Reach → Toss、lower crosshair、Mandrakes easier to catch、explosive carrots rebalanced、map shows harvested fields）；10-28 Launches December 3 on Steam and PS5；10-25 10,000 wishlists（Next Fest）；10-23 Demo Now Localized（robot rework、replant lever、robot marker）；10-21 New Demo Update（new helper robot）；10-20 Demo Update（Skylight Cave → Skylight Field、Carrot Vision limited duration 100 coins）；10-19 2,000 wishlists。
- **Steam 成就 32 条**（名称 / 描述 / 全球 %，2026-12-25，0 hidden）见 `keyword-results/quadrillioncarrots-sources.md` O4。最低 **Gotta Carrot Them All! 29.2%**（完成胡萝卜收藏）；最高 It Ain't Much But It's Honest Work 99.0%。
- **社区（仅交叉，全标 Community）**：quadcarrots.wiki（safe code 4 符号每存档随机、10 glyph、4 zones、Field 1–4 槽位、Air Strike；14 升级组 51 项 240,572 coins；8 工具价格 21,110；3 类机器人 14 台 36,400、10 Propeller Boxes、摸 10 次发怒；12 spawn 22 Mandrakes、14 Teleport Stones、15 Chain Stones、8 终极 22 Carrot Souls；10 figurines 位置；25 targets 分布；20 chests 7,300、23 coin piles 414；Hidden Pass 7,777 田 +15% Income；Forgotten Island 30,000 田 +15% Income、Elden Mandrake；控制键表）；whisperofthehouse.com（walkthrough、333 Pitchfork、450 Collector、777 Rake）；quadcarrots.wiki 平台页（PS5 $6.99、Steam 发售后 15% 折扣、demo 日期、无 mod、13 语言）。

## 3. 关键词依据（与矩阵对应）

- 词库簇（176 独立词 / 180 有效词条）：safe code / safe symbols / safe order / lock code / code in barn / air strike code（→ `safe-code-guide`，页型 codes，**不是兑换码**）；guide / tips and tricks / walkthrough / not enough money / how to get boomerang / how to save / game length（→ `beginner-guide`）；how to open the great gate / how to catch mandrake / how to get carrot souls / hidden pass / new island / get out of cave（→ `great-gate-and-portal-guide`）；robot locations / robot map / robot types / how to move robots / make robot angry / install propeller（→ `robots-and-propeller-guide`）；best upgrades / upgrade guide / all tools / all upgrades / fully upgrade all tools（→ `tools-and-upgrades-guide`，页型 tier-list）；collectibles / collectibles map / all targets / 25 targets / targets map / targets reward / figurines / all chests（→ `collectibles-and-targets-guide`）；release date / price / steam deck / ps5 / xbox / multiplayer / demo / game size / engine / mobile / update / patch notes（→ `release-date-platforms-faq`，页型 faq）；achievements / achievement guide / trophy guide / 100 guide / 100 percent / gone with the carrots（→ `achievements-guide`）。**不做兑换码 codes 页**（买断制无兑换码；`--no-codes` 建站；「无兑换码」在 `/faq` 回答）；`best upgrades` 同时进入 `/tier-list` 路由页。
- 噪声/撞名（24.7% 噪声，不建页）：`quadrillion` 系列 Clicker Heroes / Minecraft / cookie clicker / quadrillion game answers、carrot 种植与空气炸锅词。
- 矩阵：`keyword-results/quadrillioncarrots-matrix.md`（8 组 MECE：Barn 保险箱 / Beginner / Portal-Great Gate-Mandrakes / Robots-Propeller / Tools & Upgrades / Collectibles-Targets-Chests / Release-Platforms-Multiplayer FAQ / Achievements；P0 8 行 = 8 guide；`/faq` 与 `/tier-list` 路由单列；P1 4 行未建）。
- `node scripts/keyword-coverage.mjs --slug quadrillioncarrots --check` → **exit 0，P0 8/8 = 100%**，矩阵外只有 `faq` + `tier-list` 路由（预期）；P1 2/4 = 50%（D+30 前补）。

## 4. 页面矩阵（8 篇 guide + 2 个路由）

| slug / 路由 | 搜索意图 | 页型 | 词数 | 非文字元素 | title / desc 字符 |
|---|---|---|---:|---|---|
| `/guides/safe-code-guide` | Barn 保险箱 4 符号码每存档随机、10 glyph、4 个区的蓝色卖点管子、Field 编号 = 拨盘槽位、给 Air Strike、打不开排查、无兑换码 | codes | 1,600 | SVG `safe-code-dials.svg` + 5 表 | 56 / 160 |
| `/guides/beginner-guide` | 首 200 根 → 钥匙 → Barn；Hold to Pull / Pitchfork / Collector 次序；控制键表；前期买什么、卖点 30 s、钱不够怎么办、常见错误、爆炸胡萝卜与 Mandrake 初遇 | beginner | 1,599 | SVG `beginner-loop.svg` + 6 表 | 54 / 157 |
| `/guides/great-gate-and-portal-guide` | 7 颗 Teleport Stone 开 portal → 15 颗 Chain Stone 开最终大门；Mandrake 抓法 7 HP；12 spawn 22 个；Carrot Soul 与 8 终极；Hidden Pass；Cave 电梯；Forgotten Island + Elden Mandrake；两种结局 + New Game+ | boss-or-mechanic | 1,600 | SVG `portal-gate-path.svg` + 6 表 | 57 / 159 |
| `/guides/robots-and-propeller-guide` | 3 类机器人（Plucker / Collector / Hauler）价格与角色；首轮 14 个维修点地标；10 个 Propeller Box；怎么搬/召唤机器人（Beacon / Instant Call）；摸 10 次发怒；机器人不动排查 | boss-or-mechanic | 1,430 | SVG `robot-workflow.svg` + 6 表 | 60 / 153 |
| `/guides/tools-and-upgrades-guide` | 8 工具获取与价格；14 升级组与成本表；升级顺序 11 步；Carrot Price 四档；8 个 Carrot Soul 终极；农场永久加成与 Fountain | tier-list | 1,296 | SVG `upgrade-tier.svg` + 6 表 | 54 / 152 |
| `/guides/collectibles-and-targets-guide` | 10 个胡萝卜雕像（Chef/King/Goggles/Ninja/Knight/Detective/Astronaut + Witch/Cowboy/Pirate）位置与 3 成就；25 targets 按区表 + 黄金 Grenade Launcher；20 宝箱 / 23 金币堆；Hidden Pass | boss-or-mechanic | 1,220 | SVG `collectibles-map.svg` + 4 表 | 55 / 158 |
| `/guides/release-date-platforms-faq` | 12-03 发售（Steam + PS5）、$5.99、Steam Deck Verified、单人不支持多人、13 语言、配置、评测 89% (1,468)、更新历史 10-19→12-18、demo、无兑换码 | faq | 1,283 | SVG `release-timeline.svg` + 5 表 | 58 / 156 |
| `/guides/achievements-guide` | 32 个 Steam 成就官方名 + 描述 + 全球完成率（API 2026-12-25）、难度带、最难 3 个拿法、区名怪癖（Skylight Cave / Leaping Heights）、targets 不计成就、PS5 奖杯 [Unconfirmed] | boss-or-mechanic | 1,219 | SVG `achievements-grid.svg` + 7 表 | 59 / 154 |
| `/faq`（app/faq/page.tsx） | 15 条购买前问答 | faq | — | FAQPage JSON-LD | 模板 title |
| `/tier-list`（app/tier-list/page.tsx） | S/A/B/C/D 编辑优先级（Hold to Pull · Pitchfork · First Collector → Carrot Price tier 1 / Inventory auto-box / Sprint·Jump·Carrot Vision → Rake / robot upgrades → Grenade Launcher · Vacuum · Turbo Motor · Beacon → Fountains / Boomerang / max all）+ What Changes This Order + 5 条 Sources + Update Log | tier-list | — | 5 层 tier 展示 + Sources | 模板 title |

- 合计 guide 正文词数：**11,247**（单篇 1,219–1,600，全部 ≥1,200）；lint 0 ERROR / 0 WARN；静态检查 8/8 通过。
- H1 全 1；`related` 块状数组 5–6 条且全部指向存在 slug；sources 5–6 条且 ≥3 Official；每篇 1 张原创 SVG（8 张，`public/images/*.svg`，英文标注 + `<title>/<desc>` + alt + 图注，xmllint 通过；无竞品截图或 AI 生成假画面）；每篇 ≥4 张 ≥5 行数据表。
- **数字来源口径**：成就全球完成率一律取 Steam API 2026-12-25 值（社区站上的旧值如 15.7% / 20.4% 未采用）；工具/升级/机器人/区域/收集品具体数值来自 quadcarrots.wiki（数据挖掘）并在正文标 Community；PS5 价格、引擎、Leaping Heights 映射标 Community / [Unconfirmed]。

## 5. 使用的来源（URL + 抓取日期 2026-12-25）

官方（A 级，O1–O5）：
- O1 Steam appdetails：https://store.steampowered.com/api/appdetails?appids=5152560&l=english&cc=us ；商店页：https://store.steampowered.com/app/5152560/Quadrillion_Carrots/ ；O3 评测汇总同页
- O2 Steam News：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=5152560&count=20&maxlength=0&format=json ；https://store.steampowered.com/news/app/5152560
- O4 Steam 成就页：https://steamcommunity.com/stats/5152560/achievements/ （32 条内嵌 JSON）；O4b 全球完成率 API：https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=5152560
- O5 商店页 Key Features / 成就描述（工具名、系统名）

社区（B 级，C1–C5）：
- C1 quadcarrots.wiki（18 页）：/safe-code/、/guides/beginner-tips-and-tricks/、/guides/mandrakes-and-carrot-souls/、/guides/how-to-make-robot-angry/、/guides/robot-locations-and-propeller/、/guides/best-upgrades-and-tool-order/、/guides/all-collectible-locations/、/guides/all-target-locations/、/guides/walkthrough-ending-and-new-game-plus/、/guides/platforms-price-multiplayer-and-mods-faq/、/guides/hidden-pass-chests-and-secrets/、/guides/field-rewards-and-fountain-buffs/、/guides/forgotten-island-and-elden-mandrake/、/guides/controls-and-keybinds/、/guides/100-percent-and-troubleshooting-tips/、/guides/alternate-ending-requirements/、/guides/sell-point-locations-and-prices/
- C2 whisperofthehouse.com/quadrillion-carrots（walkthrough，12-12 更新）
- C3 quadrillioncarrotswiki.wiki（sitemap 线索）
- C4 Steam 社区指南列表 https://steamcommunity.com/app/5152560/guides/ （19 条标题）
- C5 quadrillioncarrotswiki.com/page/sources/ ；showgamer.com（无匹配链接）；tposegaming.com 403

## 6. 执行证据链

| 步骤 | 命令 | 退出码 | 结果 |
|---|---|---:|---|
| 生成站点 + GA4 | `node scripts/new-site.mjs --slug quadrillioncarrots --name "Quadrillion Carrots" --developer "TryMyGames" --publisher "Own It Interactive" --release-date 2026-12-03 --steam-id 5152560 --domain quadrillioncarrotswiki.vercel.app --no-codes --description "…" --genre-line "…"` | 0 | 站点生成；GA4 一次成功：**propertyId 571598217 / measurementId G-2YGSJ2MRXB**；`.agent/ga4-ids.json`、`dashboard/lib/sites.ts` 写入；飞书「站点台账(人工)2026-12」补行（站点 + GA4 两列）；⚠️ `--no-codes` 警告 `lib/metadata.ts` codes 文案模式未命中 → 手工把 `"Quadrillion Carrots codes"` 改为 `"Quadrillion Carrots safe code"` |
| lint（全站） | `node scripts/lint-guides.mjs quadrillioncarrotswiki` | 0 | 8 篇全部通过（0 ERROR / 0 WARN） |
| 静态检查 | 内联脚本（title/description 长度、H1、related 块状） | 0 | 8/8 通过 |
| 残留 | `node scripts/check-site-residue.mjs quadrillioncarrotswiki` | 0 | 无模板残留 |
| 矩阵覆盖 | `node scripts/keyword-coverage.mjs --slug quadrillioncarrots --check` | 0 | P0 8/8 = 100%；矩阵外 `faq`、`tier-list` 路由 |
| SEO 本地 | `node scripts/seo-check.mjs --site quadrillioncarrotswiki` | 0 | ERROR 0 / WARN 1（S-CANONICAL-STATIC，已知缺口） |
| build | `pnpm install` + `pnpm build` | 0 | ✓ Compiled successfully；21/21 静态页（8 guide + /、/guides、/faq、/tier-list、/about、/privacy、/terms、/contact、/robots.txt、/sitemap.xml …） |
| Vercel link | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" vercel link --yes --project quadrillioncarrotswiki --scope team_Mwrd2QP7hPgKN6pawiY5tOCm`（在站点目录内执行） | 0 | 创建项目 `prj_wjwIa7jgIEK3EhGVU5n0w7eC7bE0` + `.vercel/project.json` + `.env.local`（gitignored）。⚠️ 第一次在 games-site/ 根执行时把 `.vercel/` 与 `.env.local` 写到了 games-site/ 根 → 已删除后进站点目录重做 |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh quadrillioncarrotswiki` | 0 | 新部署 `quadrillioncarrotswiki-hizgsxfoa-…vercel.app`；HTTP 200；`deploy-log.jsonl` status ok（21:36:29 +0800）；脚本 `vercel inspect` 3 次未取到 alias（⚠️）→ 事后 `vercel inspect <deployment>` 确认 Aliases 含 `https://quadrillioncarrotswiki.vercel.app`；内容级复验 `/guides/safe-code-guide` 标题、`/tier-list`、`/faq` 正文线上命中 |
| 线上验证 | `dig +short @1.1.1.1 quadrillioncarrotswiki.vercel.app` → 216.198.79.3 + `curl --resolve` | 0 | `/`、`/faq`、`/tier-list`、`/guides`、8 篇 guide、`/about`、`/privacy`、`/terms`、`/contact`、`/images/safe-code-dials.svg`、`/icon.png`、`/google12f8715471cef7b7.html`、`/sitemap.xml`、`/robots.txt` 全部 **200**；8 guide H1 全 = 1；sitemap **16 loc**；robots Allow / + Sitemap；线上 HTML 含 `G-2YGSJ2MRXB` |
| SEO 线上 | `node scripts/seo-check.mjs --site quadrillioncarrotswiki --live --report logs/seo-fix-quadrillioncarrotswiki.md` | 0 | ERROR 0 / WARN 13（L-CANONICAL×4、L-TITLE-LEN×4、L-DESC-LEN×4、S-CANONICAL-STATIC；均为 WARN 口径暂不处理项；其中 `achievements-guide` 线上 title 86 / desc 164 是模板 `%s · 站名` 追加所致，frontmatter 为 59 / 154） |
| 广告位 | `node scripts/check-ad-slots.mjs quadrillioncarrotswiki` | 1 | ⚠️ 预期：`zone global/SocialBar 无广告 ID`、`zone guide/NativeBanner 无广告 ID`（人工待办：飞书「站点台账(人工)」填两列） |
| 看板注册 | `node scripts/check-dashboard-registry.mjs --site quadrillioncarrotswiki` | 0 | ✓ 已在 dashboard 注册 |
| build-history | 追加 `logs/build-history.json` builds[152] | 0 | 153 条；words 11,247；ga4 G-2YGSJ2MRXB |
| 统计 | 未跑 `update-stats.mjs`（按任务要求不动 STATS-游戏站点统计.md，交主 Agent） | — | — |

## 7. 待人工 / 后续

1. **广告位（人工）**：飞书「站点台账(人工)2026-12」填 `quadrillioncarrotswiki` 的两个广告位代码（global + guide），20:00 sync-ledger-manual 回填并部署；MUST NOT 手改 `lib/adsterra-zones.ts`。
2. **GSC**：模板验证文件 `public/google12f8715471cef7b7.html` 在线 200；GSC 账号（zhaoq8278@gmail.com，profile 7）尚未建属性并验证 → 待人工/主 Agent 处理，随后 `gsc-submit-sitemaps.mjs` 自动提交。
3. **Dashboard 线上生效**：`dashboard/lib/sites.ts` 已本地注册（new-site 写入）；确认线上 dashboard 是否含新站（若 webhook 未自动生效，按既有做法 `cd dashboard && NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" vercel --prod --yes` 手工部署）。
4. **STATS**：未跑 `node scripts/update-stats.mjs`，由主 Agent 处理。
5. **`public/icon.png`** 仍为模板图标。
6. **`--no-codes`**：`lib/metadata.ts` 的 codes 关键词已手工改为 `Quadrillion Carrots safe code`（模板 pattern 未命中）。
7. **P1 候选未建**：`patch-notes-history`、`hidden-pass-and-secrets`、`forgotten-island-guide`、`chests-and-coin-piles`（矩阵 P1 行保留，D+30 前按数据补）。
8. **本地 `.env.local` / `.vercel/` 不入库**；`public/` 含 8 张 SVG 与 GSC 验证文件；commit 时若受全局 gitignore 影响需 `git add -f quadrillioncarrotswiki/public/`。
9. 本轮未跑 git commit / push（coordinator 中央提交）。
10. **生命周期**：daily-scan 判「未定」→ 建站核验为周期候选倾向（单机、无多人/工坊、21 天 4 次更新但体量小）；D+60 按 GSC 留存复核是否转长期维护。
11. **数据来源提醒**：工具/升级/机器人/收集品数值来自社区数据挖掘站 `quadcarrots.wiki`（Steam build 27552034），正文已逐处标 Community；官方未公布引擎（正文标 Unconfirmed，社区称 Unity）；PS5 价格与奖杯列表未经官方确认。
