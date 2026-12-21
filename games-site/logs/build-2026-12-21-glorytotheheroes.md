# BUILD-2026-12-21-glorytotheheroes — 建站记录

- 任务：BUILD-2026-12-21-glorytotheheroes
- 日期：2026-12-21
- 站点目录：`glorytotheheroeswiki/`
- 域名：`https://glorytotheheroeswiki.vercel.app`
- 游戏：Glory To The Heroes™（Steam appid 2239670），开发商/发行商 Deaf Tone Games（自研自发），Early Access 2026-10-09，UE（0.2.7 起 Unreal Engine 6 fork），PvPvE mil-sim
- 版本基准：Early Access 0.2.75（2026-12-20 补丁）
- 关键词报告：`keyword-results/glorytotheheroes.md`（2026-12-21 采集：有效词 125 / 独立词 120 / 攻略型 17 / 品类 shooter / 请求失败 0）
- 前置产物（本次补齐）：`keyword-results/glorytotheheroes-matrix.md`、`keyword-results/glorytotheheroes-sources.md`

## 1. 候选证据与三道闸

- `logs/daily-scan-2026-12-21.md` 建站队列：Glory To The Heroes™（appid 2239670，B 池 in-ea，2026-10-09，D+72，评测 558→复核 559，独立词 120，攻略型词 17，占比 13.6%，P=1）。
- `logs/serp-verdicts.json`：`glorytotheheroes` 已记录 `P=1`（< 3）。
- 闸 1 需求：独立词 120 ≥ 20，攻略型词 17 ≥ 15 — 通过。
- 闸 2 竞争：`P_eff = 1 < 3` — 通过。
- 闸 3 内容可写：官方 Steam 商店页 + 42 条官方公告（含 Complete FAQ & Roadmap、0.1.95、0.2.0、0.2.7、0.2.75）+ 官网 + 社区讨论/评测，可填满 8 页且每页 ≥2 源含 ≥1 官方 — 通过。
- 站目录预检：`ls -d glorytotheheroeswiki` 初始不存在。
- 简报事实前提核验：Steam appdetails 的 `publishers` = **Deaf Tone Games**（与 developer 相同，非第三方发行商）。简报写「formerly Spacedev Games」：本次抓取的官方页/公告未出现 Spacedev 名称，已记入 sources 缺口清单标 `[Unconfirmed]`，站内未采用该前身说法。

## 2. 关键词依据（与矩阵对应）

- 词库簇：release/price/platforms/console/ps5/xbox/steam deck/review（66 条 Info 词的大头）→ `release-date-platforms` + `/faq`
- guide/tips/wiki/gameplay → `beginner-guide`
- controls/settings/best settings/graphics settings/drone controls/controller support/fps → `controls-settings` + `/tier-list`（"best settings" 词）
- weapons/all weapons/gear/skills/loadout → `weapons-gear`
- maps → `maps-guide`
- game modes → `game-modes`
- multiplayer/co op/single player/player count/active players → `multiplayer-coop`
- mods/roadmap/update/playtest/demo/2023/alpha → `roadmap-mods-updates`
- 撞名/噪声（film/movie/rotten tomatoes/imdb/wotr/wikipedia/kickstarter/patreon 等）不建页；`/faq` 明确说明只覆盖 Steam 游戏 appid 2239670。

## 3. 使用的来源（URL + 抓取日期 2026-12-21）

官方（A 级）：
- O1 Steam appdetails：https://store.steampowered.com/api/appdetails?appids=2239670&l=english&cc=us （另 Playtest app 3755000：`?appids=3755000`）
- O1 Steam 商店页 HTML：https://store.steampowered.com/app/2239670/ （评测汇总、popular tags、EA Q&A、DLC 列表）
- O2 Steam News API（42 条，`maxlength=0`）：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=2239670&count=60&maxlength=0&format=json
  - 关键公告：Complete FAQ & Roadmap（2026-10-04，gid 1845383656391441）；EA 公告（2026-10-01，gid 1845383656384162）；Global EA Launch Times（2026-10-09，gid 1846018067932926）；0.1.1–0.1.9 各补丁；0.1.95（2026-11-13，gid 1849192144186460）；0.2.0（2026-11-16，gid 1849458702690944）；0.2.1（gid 1849458702694459）；0.2.2（gid 1849827110429658）；0.2.3（gid 1849827110447691）；0.2.4（gid 1850460852985291）；0.2.5（gid 1851095567573360）；0.2.7（2026-12-17，gid 1852363463732844）；0.2.75（2026-12-20，gid 1852363463744693）
  - 历史公告：2026-09-16 Public Server Slam、2026-04-07 PvP stress test、2026-03-22/03-18 playtest、2025-01-01 Public Demo 2 V2、2023 Alpha/Demo/Ukrainian Games Festival 等
- O3 官网：https://glorytotheheroes.com.ua/ （SPA，正文自 `/assets/index-ero7Ds8O.js`；meta author Deaf Tone Games LLC；roadmap 条目与 425+ km² 等）
- O4 Steam Playtest app：https://store.steampowered.com/api/appdetails?appids=3755000&l=english&cc=us + 其新闻 2 条

社区（B 级）：
- B1 Steam 用户评测：https://steamcommunity.com/app/2239670/reviews/?browsefilter=toprated&l=english （抓取 2026-12-21，前 10 条；含 SleepySnail 12-13 平衡意见、EnzoXIV 12-05 沉浸/反无人机体验、FOURTY4 11-26 性能自报等）
- B2 Steam 讨论区：https://steamcommunity.com/app/2239670/discussions/ （列表 + 4 帖正文：玩家数 150–200/日 300 周末、Needs a Compass.、persistent frontline 24/7、friendly 识别）

完整摘录见 `keyword-results/glorytotheheroes-sources.md`。

## 4. 页面矩阵（8 篇 guide + 2 个路由）

| slug / 路由 | 搜索意图 | 页型 | 词数 | 非文字元素 | title / desc 字符 |
|---|---|---|---:|---|---|
| `/guides/release-date-platforms` | 发售日、价格/DLC、平台/主机、Steam Deck、配置、语言、手柄、评测 | faq | 1,268 | 4 个数据表（Quick Facts、DLC、平台、PC 配置） | 51 / 156 |
| `/guides/beginner-guide` | 新手前几小时：训练场、套件/死亡、模式顺序、伤势、无人机、小队、Field Skills | beginner | 1,480 | SVG `first-deployment.svg` + 3 表 | 53 / 155 |
| `/guides/controls-settings` | 键位、FPV 手柄、Immersive camera、ADS 灵敏度、图形/性能设置 | boss-or-mechanic | 1,338 | SVG `settings-panel.svg` + 4 表 | 50 / 154 |
| `/guides/weapons-gear` | 武器族/熟悉度、瞄具、装备/电子战、Field Skills、Workbench、战利品倍率 | boss-or-mechanic | 1,455 | SVG `weapon-families.svg` + 4 表 | 49 / 152 |
| `/guides/maps-guide` | 四张 EA 地图对比、Krynky/Chasiv Yar/Izium/Serebryansky、规划地图、地形建议 | boss-or-mechanic | 1,354 | SVG `map-overview.svg` + 2 表 | 53 / 151 |
| `/guides/game-modes` | Contact / Night Ops Contact / Operations / Frontline / PvE / Training 规则与收益 | boss-or-mechanic | 1,368 | SVG `mode-overview.svg` + 4 表 | 47 / 160 |
| `/guides/multiplayer-coop` | 人数、服务器区域、单人、小队通讯、team-kill、跨平台、社区平衡反馈 | faq | 1,271 | SVG `squad-comms.svg` + 2 表 | 45 / 156 |
| `/guides/roadmap-mods-updates` | 路线图、0.1.1→0.2.75 更新表、MODS/Workshop 现状、Playtest/Demo/2023 历史、擦档 | faq | 1,231 | SVG `roadmap-timeline.svg` + 2 表 | 50 / 158 |
| `/faq`（app/faq/page.tsx） | 购买前事实问答 14 条（JSON-LD FAQPage） | faq | — | FAQ 组件 + 结构化数据 | title 54 / desc 156 |
| `/tier-list`（app/tier-list/page.tsx） | 编辑视角新兵优先学习顺序（S/A/B/C 4 层 + Sources + 更新日志） | tier-list | — | 4 层 tier 展示 + Sources 区 | title 60 / desc 157 |

- 合计 guide 正文词数：**10,765**（单篇 1,231–1,480，全部 ≥1,200；总 ≥8,000）。
- 每篇正文含 1 个 markdown H1、首段 48–60 词、≥2 表或 SVG + 表、≥5 条站内 `/guides/` 内链、sources ≥2 且 ≥1 条 `tier: Official`；`related` 均为块状数组。
- 7 张原创 SVG 存于 `glorytotheheroeswiki/public/images/`，全部英文标注 + 正文字面 alt + 图注；未使用竞品截图或 AI 生成假游戏画面。
- 首页 `app/page.tsx` 已填 6 条 FAQ_ITEMS 与 3 条 QUICK_LINKS（指向 beginner-guide / guides / faq）；`app/faq/page.tsx` 已填 14 条；`app/tier-list/page.tsx` 已填 4 层 PRIORITY_TIERS + 5 条 Sources（S-PLACEHOLDER 0）。

## 5. 命令与退出码

| 步骤 | 命令 | 退出码 | 结果 |
|---|---|---:|---|
| 生成站点 + GA4 | `node scripts/new-site.mjs --slug glorytotheheroes --name "Glory To The Heroes" --developer "Deaf Tone Games" --publisher "Deaf Tone Games" --release-date 2026-10-09 --steam-id 2239670 --domain glorytotheheroeswiki.vercel.app --dir glorytotheheroeswiki --description "..." --genre-line "..." --no-codes` | 0 | 生成成功；GA4 自动建属性成功（见 §7）；`--no-codes` 对 `lib/metadata.ts` 的清理正则未命中（模板改双引号），已手动删除 `Glory To The Heroes codes` 关键词 |
| Dashboard 注册 | `node scripts/check-dashboard-registry.mjs --site glorytotheheroeswiki` | 0 | ✓ 已在 dashboard 注册 |
| Guide lint | `node scripts/lint-guides.mjs glorytotheheroeswiki` | 0 | 8 篇，0 ERROR / 0 WARN |
| 模板残留 | `node scripts/check-site-residue.mjs glorytotheheroeswiki` | 0 | ✓ 无模板残留（deploy 脚本 0b 步复验同） |
| SEO 本地 | `node scripts/seo-check.mjs --site glorytotheheroeswiki` | 0 | ERROR 0 / WARN 1（仅 S-CANONICAL-STATIC 已知缺口） |
| 依赖安装 | `cd glorytotheheroeswiki && pnpm install` | 0 | pnpm v12.15.0，Done in 1.2s |
| 构建 | `cd glorytotheheroeswiki && pnpm build` | 0 | ✓ Compiled successfully；21/21 静态页；路由含 `/` `/faq` `/tier-list` `/guides` `/guides/[slug]`(8 路径) `/sitemap.xml` `/robots.txt` + 信任页 |
| Vercel link | `vercel link --yes --project glorytotheheroeswiki --scope team_Mwrd2QP7hPgKN6pawiY5tOCm`（NODE_OPTIONS DNS patch） | 0 | 创建项目 + `.vercel/project.json`；另生成 gitignored `.env.local` |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh glorytotheheroeswiki` | 0 | 新部署 `https://glorytotheheroeswiki-cu6qwh0la-zhaoq0103s-projects.vercel.app`；脚本内 inspect 3 次取别名失败打印「未知」，手工 `vercel inspect glorytotheheroeswiki.vercel.app` 确认 Aliases 指向本次部署、status ● Ready；`logs/deploy-log.jsonl` 记录 status ok |
| SEO 线上 | `node scripts/seo-check.mjs --site glorytotheheroeswiki --live --report logs/seo-fix-glorytotheheroeswiki.md` | 0 | ERROR 0 / WARN 11（L-TITLE-LEN×5、L-CANONICAL×4、S-CANONICAL-STATIC×1、L-DESC-LEN×1；均为暂不处理项）；报告已写 `logs/seo-fix-glorytotheheroeswiki.md` |
| 广告位（静态） | `node scripts/check-ad-slots.mjs glorytotheheroeswiki` | 1 | 预期失败：`zone global/SocialBar 无广告 ID`、`zone guide/NativeBanner 无广告 ID`（新站 zones 空，等人工填飞书；未改 zones） |
| 广告位（线上） | `node scripts/check-ad-slots.mjs --live glorytotheheroeswiki` | 1 | 同上（静态已失败，live 未继续抓取；HTML 无 container- 因 zones 为空） |
| 新站体检 | `node scripts/check-new-sites.mjs --site glorytotheheroeswiki` | 0 | 线上 200 / sitemap 16 / H1 1 / GA4 有 / 看板 有（本地注册）/ GSC 有（验证文件）/ SEO 0 ERROR；缺口：广告位缺、看板本地已注册但线上未生效（dashboard 需随 commit/push 部署）、待补 GSC 属性 |

## 6. 线上验证证据（2026-12-21）

- DNS：`dig +short @1.1.1.1 glorytotheheroeswiki.vercel.app` → `216.198.79.195`，全部用 `curl --resolve`。
- 生产 alias：`vercel inspect glorytotheheroeswiki.vercel.app` → deployment `dpl_F1kBFwudqVCzBsGJpD8hQ4R3Ei5P`，status `● Ready`，Aliases 含 `https://glorytotheheroeswiki.vercel.app` 与 `https://glorytotheheroeswiki-zhaoq0103s-projects.vercel.app`。
- 逐页 HTTP/H1：`/` 200 h1=1；`/faq` 200 h1=1；`/tier-list` 200 h1=1；`/guides` 200 h1=1；8 篇攻略全部 200 h1=1；未知路径 `/__missing_xyz` 404 h1=1（真 404）。
- 静态资源：`/sitemap.xml` 200；`/robots.txt` 200（`Allow: /`，`Sitemap: https://glorytotheheroeswiki.vercel.app/sitemap.xml`）；`/google12f8715471cef7b7.html` 200；`/icon.png` 200；7 张 `/images/*.svg` 全部 200。
- sitemap 共 16 条 loc：首页、`/guides`、`/faq`、`/tier-list`、`/about`、`/privacy`、`/terms`、`/contact` + 8 篇攻略（beginner-guide、controls-settings、game-modes、maps-guide、multiplayer-coop、release-date-platforms、roadmap-mods-updates、weapons-gear）。
- 内容级验证：8 篇攻略逐页 grep 本次新增 H2 标题全部命中（OK×8）；`/faq` grep 到 "When did Glory To The Heroes release?"；`/tier-list` grep 到 "Training Range Level 1"。

## 7. 配置与台账状态

- GA4：已由 `new-site.mjs` 自动创建（dashboard API + 服务账号）：
  - propertyId **571244732**
  - measurementId **G-JV5FTHSG13**
  - `glorytotheheroeswiki/lib/seo-config.ts` 的 `googleAnalyticsId` 已写入 `G-JV5FTHSG13`（未手改）
  - `dashboard/lib/sites.ts` 已由脚本写入注册条目（`check-dashboard-registry` exit 0）
  - 飞书「站点台账(人工)2026-12」已由脚本补 `glorytotheheroeswiki` 行（站点 + GA4 两列）
- GSC：模板验证文件 `public/google12f8715471cef7b7.html` 在线 200；`node scripts/gsc-auth.mjs --status` 显示账号 131 个已验证属性、台账 GSC=是 119 行对得上 119 行，本新站尚未在 GSC 账号中建属性/验证（待人工或主 Agent 按 profile 7 流程处理）。
- 广告位：`lib/adsterra-zones.ts` 保持模板空值（未手改）；待人工在飞书填写两个广告位代码，20:00 `sync-ledger-manual.mjs` 回填+部署。
- 图标：`public/icon.png` 仍为模板图标（new-site 人工待办 1）。

## 8. QA 快速结论（docs/agents/05 + 06）

**QA 结论：PASS（附待人工项）**

- Residue 扫描：✅ Clean。`check-site-residue.mjs` exit 0；无 `{{UPPER_SNAKE}}`、无模板源站发行商硬编码、无他站游戏名/域名、无 Hugo shortcode；`grep -i codes` 仅剩 `--no-codes` 清理后无 codes 文案。
- 内容/编造核查（全量 8 页 + `/faq` + `/tier-list` 逐页对照 O1–O4）：
  - 数值类断言均来自官方抓取：559 评测/82%、263/87%、$29.99/$20.99(-30%)、DLC $10/$30/$4.99、45 GB、16/32 GB RAM、24–48 / 48 / 24 玩家、300 m hex、120 AI/队、20–40 min、5→10 重部署、14 Field Skills、54 courses/6 tracks、8 weapon families I–V、24 Workshop recipes、50 m zeroing、425+ km²、~2.2×2.2 km、~79×54°/25°/1.4×、30 mm、180 s、25 m、10 s、0.2.7 各倍率表等。
  - 具名实体（武器 PKM/VSS Vintorez/Benelli M4/AK-205/AK-200/AK-12 Gen 2/PKM/PKP/M249/G28/SVDS/RPG-26/M72；瞄具 Vortex XM157/Razor HD Gen II-E/Gen III/1P78 Kashtan/PVS-14/1PN138/PVS-15/PVS-23/GPNVG-18；厂商 Sumizhnyk/Store Lady；地图 POI 列表；Chuyka/Bulat/Bulats/Kvertus/Triton/Saniya）全部能在 O2 公告原文找到；未出现的概念（如「前身 Spacedev」）标 `[Unconfirmed]` 且不写入正文断言。
  - 未公布项明确标 `[Unconfirmed]`：Steam Deck 可玩性、完整默认键位表、武器具体数值/技能每级数值、官方 MOD 支持/第三方 MOD、是否回归免费 Demo、主机版仅写「截至 2026-12-21 未公布」。
  - 社区数字（玩家数 150–200/日 300 周末、单评测 380–500 FPS）均标 `Community` 并注明未独立验证；价格/评测为 2026-12-21 快照并提示会变。
  - 战争题材表述保持中性：仅转述官方设定（乌克兰/俄罗斯双方可玩、PvE 为乌方），不做立场性评价。
- 一致性：版本号统一 Early Access 0.2.75 / updated 2026-12-21；developer/publisher 全站一致 Deaf Tone Games；Hero/FAQ/Tier/guides/home-content 无他游戏残留；`app/page.tsx` QUICK_LINKS 已由「boss」改为通用 mil-sim 文案。
- 写作规格：8 篇 title 45–53 字符、description 151–160、正文 H1 各 1、首段 48–60 词、词数 1,231–1,480、内链 5–9 条/篇、表格 2–4 个/篇 + 7 张原创 SVG；`related` 块状数组；sources 每篇 6–7 条（Official ≥5，weapons/roadmap/maps/controls/release 亦含官方；weapons 无 Community 但 Official 6 条满足 ≥2 源 ≥1 官方）。
- 构建/部署：build exit 0；deploy exit 0；线上全部 200、H1=1、sitemap 16 条含全部 8 攻略、真 404。
- GA4/GSC/看板 sanity：GA4 属性已建 + seo-config 已写 + dashboard 本地注册 ✓；GSC 验证文件在线 200，但 GSC 属性未建（待人工）；dashboard 线上未生效是因为 dashboard 走 Git 集成部署，需 coordinator commit/push。

## 9. 待人工 / 待主 Agent 事项

1. **广告位（人工）**：在飞书「站点台账(人工)2026-12」的 `glorytotheheroeswiki` 行填写两个广告位代码；`check-ad-slots.mjs` 目前 exit 1 属预期。MUST NOT 手改 `lib/adsterra-zones.ts`。
2. **GSC（人工/主 Agent）**：在 GSC 账号（zhaoq8278@gmail.com，ego profile 7）为 `https://glorytotheheroeswiki.vercel.app` 建属性并验证（验证文件已在线 200），随后 `gsc-submit-sitemaps.mjs` 自动提交 sitemap。
3. **Dashboard 线上生效**：`dashboard/lib/sites.ts` 已本地注册；需 coordinator 提交并推送，Dashboard Git 集成部署后 `/api/traffic` 才会出现新站（`check-new-sites` 报「看板本地已注册但线上未生效」）。
4. **Git 提交**：本任务按约束未执行 `git add` / `git commit`；新增文件：`glorytotheheroeswiki/`、`keyword-results/glorytotheheroes-matrix.md`、`keyword-results/glorytotheheroes-sources.md`、`logs/seo-fix-glorytotheheroeswiki.md`、`logs/build-2026-12-21-glorytotheheroes.md`；脚本改动：`.agent/ga4-ids.json`、`dashboard/lib/sites.ts`、`logs/deploy-log.jsonl`（new-site/deploy 自动写）。注：`public/` 资源受全局 `~/.gitignore_global` 的 `Public/` 规则影响，commit 时需 `git add -f glorytotheheroeswiki/public/`（含 7 张 SVG + icon + google html）。
5. **图标**：`public/icon.png` 仍为模板图，建议后续换官方风格图标。
6. **SEO WARN（不阻塞，按 2026-10-29 决定不处理）**：静态页 canonical 缺口；title/description 长度 WARN（含模板后缀导致的线上 title 长度）；`seo-check --live` exit 0。

## 10. 未解决 / 说明

- `--no-codes` 对 `lib/metadata.ts` 的清理未命中（模板改成双引号），已手工删除 `Glory To The Heroes codes` 关键词并补入 maps/game modes/controls 关键词（`lib/metadata.ts` 属配置层，非禁止编辑的 `seo-config.ts` / `adsterra-zones.ts`）。
- `deploy-wiki-site.sh` 内 `vercel inspect` 3 次取别名打印「未知」（脚本输出解析与当前 CLI 输出格式不一致），但 `vercel inspect` 手工复核 aliases 正确、部署 Ready、线上内容级验证通过；`deploy-log.jsonl` status ok。按规则记录，不改脚本。
- 未编辑 `logs/expand-daily.json`、`keyword-results/CANDIDATE-POOL.md`、`lib/seo-config.ts`、`lib/adsterra-zones.ts`（后两者仅由 new-site.mjs GA4 步骤按允许路径写入 seo-config）。
