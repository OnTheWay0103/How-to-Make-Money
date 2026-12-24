# BUILD-2026-12-24-helaofmicemagicwiki — 建站记录

- 任务：BUILD-2026-12-24-helaofmicemagicwiki（2026-12-24 轮）
- 日期：2026-12-24
- 站点目录：`helaofmicemagicwiki/`
- 域名：`https://helaofmicemagicwiki.vercel.app`
- 游戏：**Hela: of Mice & Magic**（Steam appid 3161310），开发商 **Windup**（Windup Games AB），发行商 **Knights Peak**（另有 Boltray Games (China) / Shochiku 渠道），2026-12-01 正式发售（非 Early Access），**3D 开放世界合作冒险 · 无战斗**（1–4 人在线 + 本地双人分屏 + 单人 Shade System），$29.99
- 版本基准：**Patch 1.3.1（2026-12-17；Steam Only 合作模式 + 开场读档卡关修复）**
- 关键词报告：`keyword-results/helaofmicemagic.md`（2026-12-24 采集：原始建议 322 / 去重 254 / 有效词条 76 / 独立词 75 / 近重复变体 1 / 噪声率 70.1% / 品牌锚定率 29.9% / 33 次请求失败 0）
- 前置产物：`keyword-results/helaofmicemagic-matrix.md`、`keyword-results/helaofmicemagic-sources.md`

## 1. 候选证据与三道闸

- `logs/daily-scan-2026-12-24.json` 建站队列 `#1 Hela: of Mice & Magic`（appid 3161310，C 池 D+22，2026-12-01，668 评测，独立词 75，攻略型 25，guideShare 32.9%，P_eff 0→SERP 复核后 1）。本轮建 #1。
- 闸 1 需求：独立词 75 ≥ 20，攻略型 25 ≥ 15 — 通过。
- 闸 2 竞争：探测 `helaofmicemagic.wiki` 301（无站）、`helaofmicemagic.wiki.gg` 401 不可读、`helaofmicemagicwiki.com` 000 不可读；SERP 复核命中 2 个专属厚站 `helaofmicemagics.wiki`（sitemap 32 URL）与 `helawalkthrough.com`（sitemap 88 URL）→ `P = max(探测 0, SERP 2) = 2 < 3` — 通过（新 cohort 合并后 P_eff=1）。无官方 wiki、无 Fextralife/Game8/Fandom 专属 hub。
- 闸 3 内容可写：官方源 O1–O8（Steam appdetails/商店页、Steam News 30 条、Steam 成就页 30 条 + 全球完成率 API、Steam 讨论区 4 条置顶官方帖含 Launch FAQ、helagame.com 官网、Kinda Brave 发行商新闻稿、MY.GAMES 支持站）+ 社区源 C1–C4（helaofmicemagics.wiki 20 页、helawalkthrough.com 11 页、Steam 社区指南列表 10 条、Steam 讨论区）+ 媒体 M1–M2（Metacritic、CGMagazine PS5 review 摘要）可填满 8 页且每页 ≥2 源含 ≥1 官方 — 通过。
- 生命周期：daily-scan 脚本判「**未核**」（商店页 appdetails 不可达）；建站时实测商店页可达 —— 绿灯：合作/在线多人（1–4 人 + 本地分屏 + 跨平台）、发售 22 天内已发 2 个补丁（1.3 / 1.3.1）、开放式探索/模拟经营向、能力/配方/仪式/友谊 Build 深度；红灯：无（无纯单机线性）。按「**长期候选**」（绿灯 ≥2）处理。
- 站目录预检：`ls -d helaofmicemagicwiki` 初始不存在。
- **简报前提与官方源核验**：`developers` = **["Windup"]**、`publishers` = **["Knights Peak","Boltray Games (China)","Shochiku"]**；**$29.99**（US，2026-12-24 抓取时无折扣；发售期曾有 15% 折扣 → $25.49，社区口径）；`Dec 1, 2026`；**30 个 Steam 成就**（非 20）；评测 **Mixed (669), 69% positive**；12 种语言；Windows only（Steam）；**无 traditional combat**（官方 FAQ 原文 "traditional combat is not the solution"）；**Froggy 背包** / **Shade System**（总 4 鼠预算）/ **29.9% 品牌锚定**；**Patch 1.3.1（12-17）** 新增可达 Steam Only 模式。简报中「rituals 99 / brews recipes / animal companions」经核验：ritual 约 99、配方数为社区口径、动物伙伴 hare/magpie/pike/moose 有官方成就背书。

## 2. 事实基准（Steam appdetails / 商店页 / 新闻 / 成就页 / FAQ 帖 / 官网，2026-12-24 抓取）

- `name` Hela: of Mice & Magic；`steam_appid` 3161310；`type` game；`is_free` false；`coming_soon` false；`controller_support` full。
- `developers` ["Windup"]；`publishers` ["Knights Peak","Boltray Games (China)","Shochiku"]；`legal_notice` "© 2026 Developed by Windup Games AB. Published by Knights Peak Interactive – a division of MY.GAMES."；`website` https://www.helagame.com ；`ext_user_account_notice` "Uses Epic Online Services (EOS) for online multiplayer features."
- `release_date` **Dec 1, 2026**；`genres`: Adventure, Indie。
- `price_overview`（US）：initial 2999 / final 2999 / discount 0 → **$29.99 USD**；商店页购买区 `Buy Hela $29.99`。
- `platforms`: Windows only（mac/linux false）；`categories`: Single-player, Multi-player, Co-op, Online Co-op, Shared/Split Screen Co-op, Shared/Split Screen, **Cross-Platform Multiplayer**, Steam Achievements, Full controller support, Gamepad Recommended, Steam Cloud, Remote Play on TV, Remote Play Together, Family Sharing。
- `supported_languages` **12 种**（English* 完整音频, French, Italian, German, Spanish - Spain, Japanese, Korean, Portuguese - Brazil, Simplified Chinese, Traditional Chinese, Russian, Ukrainian）。
- `recommendations.total` **669**；商店页 HTML：**All Reviews: Mixed (669) — 69% of the 669 user reviews are positive**（2026-12-24）；popular tags：Adventure, Co-op, Exploration, Puzzle, Cute, Relaxing, Open World, Wholesome, 3D Platformer, Nature, Atmospheric, Family Friendly, Physics, Local Co-Op, Magic, Third Person, Online Co-Op, Colorful, Nonlinear, Story Rich。
- `achievements.total` **30**；商店页「New Steam Co-op Mode」= "Patch 1.3.1 brings an optional Steam only co-op mode"；About the Game：「heartfelt 3D open-world adventure about care, courage…」「Froggy backpack」「Shade System」「local split-screen, or in online co-op for up to four players」「Realistic Physics」。
- `pc_requirements` Min：Win 10 x64, i5-8600K / Ryzen 5 2600, 16 GB, GTX 1060 6 GB / RX 580 8 GB, 15 GB；Rec：Win 11 x64, i7-12700K / Ryzen 7 7800X3D, 16 GB, RTX 3070 / RX 6700 XT, 15 GB；Min Note: Split-screen Low 1080p @ 30 fps；Rec Note: Solo High 1440p @ 40 fps, Split-screen High 1440p @ 30 fps。
- **Steam News（ISteamNews，近 30 条，2026-04-17 → 2026-12-17）**：Q4 2026 window（07-16）；demo on Steam（10-08）；Steam Next Fest 10-19→10-26（demo #24 of 8,200+）；demo extended to Nov 9（11-05）；launch（12-01）；Launch Week Update（12-04）；Moomins bundle save 10%（12-09）；**Patch 1.3（12-11）**；Steam-only co-op coming（12-11）；**Patch 1.3.1（12-17）**。1.3 详情：crashes（Multiplayer menu / main menu / tongue / Shade / rebinding）、internal res >1920×1080、sniffing markers 9→20s、compass、Requests auto-expand、fast travel 提前、loading tips、Intro Cave tutorials、ritual cards difficulty/mice/reward、collision gaps、Befriend a Magpie stuck（Shiny Rock）workaround。1.3.1 详情：Steam Only vs Crossplay (default) 选择、开场读档卡关修复（Summer Memories / Dark Voice / Almost Lovers）、第 3/4 人 lobby join、loading join、split-screen mouse mix-up、animation stutter、DLSS exclusive fullscreen crash。
- **官方 FAQ 帖（Launch Edition，Steam 置顶，EggCitedBro 12-01 / 编辑 12-02）**：平台 Steam / Epic Games Store (PC) / PlayStation Store (PS5) / Microsoft Store（Day One Xbox Game Pass for PC & Xbox Series X|S） / Nintendo eShop (Switch 2)；"All platforms launch at the same time on Dec 1st!"；Harmony Edition 实体（PS5/Xbox 光盘、Switch 2 game card、artbook、soundtrack、map）；Froggy Backpack 动作；Shade System 定义；**四鼠总预算**（solo 3 Shades / 2 人 2 / 3 人 1 / 4 人 0）；Reaction Wheel 传送/换位；Shades 编号 Q/E / D-pad；分屏最多 2 人/设备、在线最多 4 人；无内置语音、Pointer System（G/F、RT/R1、Y/△）；无 traditional combat；非线性的 open-world + defined ending；12 语言；UE5。
- **Steam 成就页 30 条**（api_name / 名称 / 描述 / global %，2026-12-24）：见 `keyword-results/helaofmicemagic-sources.md` O4/O4b 全表。
- **helagame.com**：Froggy / Brew potions to heal the witch / local split-screen or online co-op / Scandinavian landscapes。
- **Kinda Brave 发行商新闻稿（12-04）**：OpenCritic 78（30 reviews）、Metacritic Switch 2 83 / PC 81 / PS5 76、PS5 user 9.1、IGN 8/10、Steam Mostly Positive。
- **Metacritic（12-24 抓取）**：PS5 75（18 reviews）、PC 81（15）、Xbox Series X 78（4）、Switch 2 71（7）；user PS5 8.1（71 ratings）——与发行商稿数字不同，正文以 12-24 抓取页为准并注明。
- **社区（仅交叉核验）**：helaofmicemagics.wiki（Potion Recipes 配方表、Abilities altar 路线与区域名、Shade System、Co-op、Rituals、Glimmer、Main Story）；helawalkthrough.com（Walkthrough 约 4h13m、23 rituals + 3 Harmony 门槛、99 rituals、Remedies 表、How to play 控制、Platforms、Co-op 分屏按键 Y、Animal friends）；Steam 社区指南 10 条列表。

## 3. 关键词依据（与矩阵对应）

- 词库簇（76 有效词 / 75 独立词）：release/price/platforms/Game Pass/epic/harmony edition/review/switch/steam（→ `release-date-platforms`）；guide/tips/gameplay/how many players/game engine/trailer（→ `beginner-guide`）；co-op/coop/couch/local/online/crossplay/multiplayer/demo co-op（→ `co-op-crossplay`）；abilities/skills/altar 能力词（→ `abilities-and-altars`，词库 `skills` 4 词 + abilities 来自扩展）；brewing/potion/remedy（词库 `potion` 类，→ `brewing-and-remedies`）；achievements/achievement guide/trophy guide（→ `achievements-guide`）；characters/enemies/boss/animals（词库 `boss` 0 词、`characters` 9 词 → `frog-pack-enemies-animals`）；update/patch/switch 2 performance（→ `updates-and-patches`）。**不做 codes 页**（$29.99 买断、无兑换码；`--no-codes` 建站，codes/safe code 在 `/faq` 作为事实问答）。
- 噪声/撞名（70.1% 噪声，不建页）：`hela` 漫威/北欧神名、`heroes of might and magic` 系列、`heal achievement guide`、`magic mouse` 硬件词等。
- 矩阵：`keyword-results/helaofmicemagic-matrix.md`（8 组 MECE：Release/Price/Platforms、Beginner、Co-op/Crossplay、Abilities/Altars、Brewing/Remedies、Achievements、Froggy/Enemies/Animals、Patch Notes；P0 8 行 = 8 guide；`/faq` 与 `/tier-list` 路由单列；词库无 tier list 后缀）。
- `node scripts/keyword-coverage.mjs --slug helaofmicemagic --check` → **exit 0，P0 8/8 = 100%**，矩阵外只有 `faq` 路由（预期）。

## 4. 页面矩阵（8 篇 guide + 2 个路由）

| slug / 路由 | 搜索意图 | 页型 | 词数 | 非文字元素 | title / desc 字符 |
|---|---|---|---:|---|---|
| `/guides/release-date-platforms` | 发售日 12-01、$29.99、PC/PS5/Xbox/Switch 2 + Game Pass day one、Harmony Edition、无 PS4/Xbox One/原版 Switch、12 语言、UE5、配置、评分为 Mixed 69% (669) / Metacritic 81/78/75/71、OpenCritic 78、IGN 8/10、补丁 1.3/1.3.1、demo 10-08→11-09、无 codes | faq | 1,327 | SVG `release-timeline.svg` + 8 表 | 55 / 152 |
| `/guides/beginner-guide` | 操作（F/Space/滑翔/Ctrl/Q/Z/Tab/Esc）、Froggy、Shade 四鼠预算、第一瓶 Arctic Tonic、Glimmer、Circle of Altars、Wayfinder、无 codes、常见错误、1.3 教程变化 | beginner | 1,594 | SVG `beginner-loop.svg` + 5 表 | 56 / 153 |
| `/guides/co-op-crossplay` | 1–4 在线、2 人分屏（Y join）、四鼠规则、Reaction Wheel、无语音 + Pointer System、Steam Only vs Crossplay、Settings→Gameplay、Public/Friends Only、host 载入 solo 存档、Crossplay On/Off、1.3.1 修复 | faq | 1,218 | SVG `co-op-modes.svg` + 3 表 | 55 / 156 |
| `/guides/abilities-and-altars` | Glide（Swish!）/ Double jump（Boing!）/ Plunge（Smash!）/ Stamina（Whoosh!）、Owl/Squirrel/Fox/Moose altar、Essence、社区配方、Circle of Altars 供奉、动物朋友、解锁顺序、常见问题 | boss-or-mechanic | 1,241 | SVG `abilities-altars.svg` + 3 表 | 55 / 158 |
| `/guides/brewing-and-remedies` | 不是传统 crafting、Magic Recipe Book、Glimmer、配方步骤不同、Blower Remedy、Tailwind/Recollector/Matchmaker（通电 zipline）、社区配方表、Secret Brew、酿造相关成就 | boss-or-mechanic | 1,258 | SVG `brewing-remedies.svg` + 5 表 | 48 / 156 |
| `/guides/achievements-guide` | 30 条 Steam 成就官方名 + 描述 + 全球完成率、19 隐藏/11 可见、分类表、最稀有/最常见、4h13m 社区、无 missable、主机 [Unconfirmed] | boss-or-mechanic | 1,386 | SVG `achievements-grid.svg` + 7 表 | 56 / 145 |
| `/guides/frog-pack-enemies-animals` | Froggy 动作表、无 traditional combat、owls/foxes（社区）、hare/magpie/pike/moose、物理玩具（skateboard/boxcar/raft/bubbles/balloons）、Arctic Mouse Trap | boss-or-mechanic | 1,231 | SVG `froggy-animals.svg` + 4 表 | 60 / 158 |
| `/guides/updates-and-patches` | 1.3（12-11）与 1.3.1（12-17）完整条目、Steam Only 切换步骤、known issues 状态、bug 反馈入口、存档影响、DLSS 崩溃 | faq | 1,235 | SVG `patch-timeline.svg` + 2 表 | 57 / 145 |
| `/faq`（app/faq/page.tsx） | 15 条购买前与站内问答（发售/价格/平台/Game Pass/人数与分屏/跨play与 Epic账号/无 codes/成就/最新补丁/无战斗/语言/评测/配置/ demo / 非官方站） | faq | — | FAQPage JSON-LD | 模板 title |
| `/tier-list`（app/tier-list/page.tsx） | 编辑视角 S/A/B/C/D 解锁优先级（Glide/Double Jump/Stamina → Plunge/Magpie/Hare/Pike → Tailwind/Recollector/Matchmaker → Rituals/cosmetics/Secret → 物理花招）+ What Changes This Order + 6 条 Sources + Update Log | tier-list | — | 5 层 tier 展示 + Sources 区 | 模板 title |

- 合计 guide 正文词数：**10,490**（单篇 1,218–1,594，全部 ≥1,200）；lint 0 ERROR / 0 WARN。
- H1 全 1、`related` 块状数组且指向存在 slug（每篇 3–6 条）、sources 4–6 条且 ≥3 Official；每篇 1 张原创 SVG（8 张，英文标注 + `<title>/<desc>` + alt + 图注，xmllint 全部通过；无竞品截图或 AI 生成假画面）。

## 5. 使用的来源（URL + 抓取日期 2026-12-24）

官方（A 级，O1–O8）：
- O1 Steam appdetails API：https://store.steampowered.com/api/appdetails?appids=3161310&l=english&cc=us ；商店页 HTML：https://store.steampowered.com/app/3161310/
- O2 Steam News（ISteamNews API）：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3161310&count=30&maxlength=20000&format=json（30 条：04-17 → 12-17）
- O4 Steam 成就页：https://steamcommunity.com/stats/3161310/achievements/ （30 条，HTML 内嵌 JSON）；O4b 全球完成率 API：https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=3161310
- O5 Steam 讨论区置顶官方帖：FAQ Launch Edition https://steamcommunity.com/app/3161310/discussions/0/563675011759620302/ ；Controller Mapping https://steamcommunity.com/app/3161310/discussions/0/563675011759667433/ ；Steam Only Multiplayer https://steamcommunity.com/app/3161310/discussions/0/415057721650366005/ ；Patch Notes index https://steamcommunity.com/app/3161310/discussions/0/563675782654069622/ ；Bug Reporting https://steamcommunity.com/app/3161310/discussions/0/563675011759658395/
- O6 官网 https://helagame.com/ ；O8 MY.GAMES 支持站 https://support.my.games/hela/
- O7 发行商新闻稿：https://news.cision.com/se/kinda-brave-entertainment-group-ab/r/hela--of-mice-and-magic-far-positivt-mottagande-fran-internationella-spelmedier-och-spelare,c4432910

社区（B 级，C1–C4）：
- C1 helaofmicemagics.wiki（20 页全抓，200）：/guides/getting-started、potion-recipes、abilities、achievements、brewing-remedies、froggy-backpack、/players/co-op-guide、shade-system、/updates/release-date、harmony-edition、/tools/system-requirements、game-pass-and-price、/guides/rituals、glimmer-guide、main-story-walkthrough、almost-lovers、summer-memories、sea-cave-puzzle、demo-walkthrough、controls
- C2 helawalkthrough.com（11 页全抓，200）：/walkthrough、how-to-play、release-date、co-op、platforms、achievements、abilities、rituals、demo-walkthrough、animal-friends、remedies
- C3 Steam 社区指南列表 https://steamcommunity.com/app/3161310/guides/（10 条，详情页落回 landing 未读正文，仅列表标题/摘要可用）
- C4 Steam 讨论区 https://steamcommunity.com/app/3161310/discussions/（180 active topics，仅线索）

媒体（C 级，M1–M2）：M1 Metacritic https://www.metacritic.com/game/hela-of-mice-and-magic/ ；M2 CGMagazine PS5 review 摘要（Steam news feed）

## 6. 执行证据链

| 步骤 | 命令 | 退出码 | 结果 |
|---|---|---:|---|
| 生成站点 + GA4 | `node scripts/new-site.mjs --slug helaofmicemagic --name "Hela: of Mice & Magic" --developer "Windup" --publisher "Knights Peak" --release-date 2026-12-01 --steam-id 3161310 --no-codes --description "…" --genre-line "…"` | 0 | 站点生成；GA4 一次成功：**propertyId 571520786 / measurementId G-M5PT98QPF4**；`.agent/ga4-ids.json`、`dashboard/lib/sites.ts` 写入；飞书「站点台账(人工)2026-12」补行（站点 + GA4 两列） |
| lint | `node scripts/lint-guides.mjs helaofmicemagicwiki` | 0 | 8 篇全部通过（0 ERROR / 0 WARN） |
| 残留 | `node scripts/check-site-residue.mjs helaofmicemagicwiki` | 0 | 无模板残留 |
| 矩阵覆盖 | `node scripts/keyword-coverage.mjs --slug helaofmicemagic --check` | 0 | P0 8/8 = 100%；矩阵外 `faq` 路由 |
| SEO 本地 | `node scripts/seo-check.mjs --site helaofmicemagicwiki` | 0 | ERROR 0 / WARN 1（S-CANONICAL-STATIC，已知缺口） |
| build | `pnpm install` + `pnpm build` | 0 | ✓ Compiled successfully；21/21 静态页（8 guide + /、/guides、/faq、/tier-list、/about、/privacy、/terms、/contact、/robots.txt、/sitemap.xml …） |
| Vercel link | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" vercel link --yes --project helaofmicemagicwiki --scope team_Mwrd2QP7hPgKN6pawiY5tOCm` | 0 | 创建项目 + `.vercel/project.json`（prj_mw8bxDQ63UGBuvhX9PoC8uo1hk30）+ `.env.local`（gitignored） |
| 部署 #1 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh helaofmicemagicwiki` | 0 | 新部署 `helaofmicemagicwiki-a0irpd14c-…vercel.app`；HTTP 200；`deploy-log.jsonl` ok |
| 部署 #2（内容修订后重新构建） | 同上（改完 typo/标签/成就表后） | 0 | 新部署 `-6asdmthfi-…vercel.app`；HTTP 200；`deploy-log.jsonl` ok |
| 部署 #3（注释清理后最终） | 同上 | 0 | 新部署 `-f6tr06ezj-…vercel.app`；HTTP 200；`deploy-log.jsonl` ok；随后 `seo-check --live` exit 0（ERROR 0 / WARN 13）、sitemap 16 loc、H1=1 |
| 线上验证 | `dig +short @1.1.1.1 helaofmicemagicwiki.vercel.app` → 216.198.79.3 + `curl --resolve` | 0 | `/`、`/faq`、`/tier-list`、`/guides`、8 篇 guide、`/about`、`/privacy`、`/terms`、`/contact`、`/images/beginner-loop.svg`、`/google12f8715471cef7b7.html`、`/sitemap.xml`、`/robots.txt` 全部 **200**；全部内容页 H1=1；sitemap **16 loc**；线上 HTML 含 `G-M5PT98QPF4` |
| SEO 线上 | `node scripts/seo-check.mjs --site helaofmicemagicwiki --live --report logs/seo-fix-helaofmicemagicwiki.md` | 0 | ERROR 0 / WARN 13（L-CANONICAL×4 已知缺口、L-TITLE-LEN×4、L-DESC-LEN×4、S-CANONICAL-STATIC；均为 WARN 口径暂不处理项） |
| 广告位 | `node scripts/check-ad-slots.mjs helaofmicemagicwiki` | 1 | ⚠️ 预期：`zone global/SocialBar 无广告 ID`、`zone guide/NativeBanner 无广告 ID`（人工待办：飞书「站点台账(人工)」填两列） |
| 看板注册 | `node scripts/check-dashboard-registry.mjs --site helaofmicemagicwiki` | 0 | ✓ 已在 dashboard 注册 |
| 统计 | `node scripts/update-stats.mjs` | 0 | STATS 更新为 124 站 / 1785 篇；新增 `helaofmicemagicwiki` 行（🆕 新站点，需手动补全信息） |

## 7. 待人工 / 后续

1. **广告位（人工）**：飞书「站点台账(人工)2026-12」填 `helaofmicemagicwiki` 的两个广告位代码（global + guide），20:00 sync-ledger-manual 回填并部署；MUST NOT 手改 `lib/adsterra-zones.ts`。
2. **GSC**：模板验证文件 `public/google12f8715471cef7b7.html` 在线 200；GSC 账号（zhaoq8278@gmail.com，profile 7）尚未建属性并验证 → 待人工/主 Agent 处理，随后 `gsc-submit-sitemaps.mjs` 自动提交。
3. **Dashboard 线上生效**：`dashboard/lib/sites.ts` 已本地注册（new-site 写入）；coordinator commit 后确认线上 dashboard 是否含新站（若 webhook 未自动生效，按既有做法 `cd dashboard && NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" vercel --prod --yes` 手工部署）。
4. **`public/icon.png`** 仍为模板图标。
5. **`--no-codes`**：`lib/metadata.ts` 的 codes 关键词由手工移除（new-site 提示 pattern 未命中）；首页/关于/guides 的 codes 文案已由脚本清掉。
6. **P1 候选未建**：`rituals-walkthrough`、`main-story-walkthrough`、`codes-faq`（矩阵 P1 行保留，D+30 前按数据补；其中 codes 类已在 `/faq` 回答无 codes）。
7. **本地 `.env.local` / `.vercel/` 不入库**；`public/` 含 8 张 SVG、icon、google 验证文件，若受全局 gitignore 影响 commit 时需 `git add -f helaofmicemagicwiki/public/`。
8. 本轮未跑 git commit / push（coordinator 中央提交）。
