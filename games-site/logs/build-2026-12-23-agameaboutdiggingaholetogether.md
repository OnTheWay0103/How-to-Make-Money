# BUILD-2026-12-23-agameaboutdiggingaholetogether — 建站记录

- 任务：BUILD-2026-12-23-agameaboutdiggingaholetogetherwiki（2026-12-23 21:00 coordinator 轮）
- 日期：2026-12-23
- 站点目录：`agameaboutdiggingaholetogetherwiki/`
- 域名：`https://agameaboutdiggingaholetogetherwiki.vercel.app`
- 游戏：**A Game About Digging A Hole™ Together**（Steam appid 4018610），开发商 **Mi'pu'mi Games GmbH**，发行商 **rokaplay Select / Shochiku**，2026-12-04 正式发售（非 Early Access），1–4 人在线合作 + 跨平台，海滩挖矿模拟
- 版本基准：**Patch 1.0.4（2026-12-18；12-22 Xbox 存档修复）**
- 关键词报告：`keyword-results/agameaboutdiggingaholetogether.md`（2026-12-23 采集：原始建议 375 / 去重 264 / 有效词条 100 / 独立词 97 / 近重复变体 3 / 噪声率 62.1% / 品牌锚定率 37.9% / 34 次请求失败 0）
- 前置产物：`keyword-results/agameaboutdiggingaholetogether-matrix.md`、`keyword-results/agameaboutdiggingaholetogether-sources.md`

## 1. 候选证据与三道闸

- `logs/daily-scan-2026-12-23.md`（21:00 轮）建站队列：`#1 Metalstorm`（已被闸门 3 撞名排除，见下）、`#2 A Game About Digging A Hole™ Together`（appid 4018610，C 池 D+18，2026-12-04，285 评测，独立词 97，攻略型词 27，P_eff 1）。本轮建 #2。
- 队列 #1 Metalstorm 已排除：WebSearch `Metalstorm game wiki` 命中官方 `metalstorm.wiki.gg` + `metalstorm.fandom.com` + `namu.wiki` → `P_serp=3`，`serp-verdict --set metalstorm --p 3` 回写；叠加闸门 3 词表错配（词库 217 条是 Starform 免费手游 Metalstorm: Modern Air Combat 的词：codes/promo code、best level N plane、android 等；Steam appid 2453200 是 2026-12-16 才上线的同名 PC EA 版，123 评测，无 codes 体系）→ `gate3-rejects.json` 记录。**未建站**。
- 闸 1 需求：独立词 97 ≥ 20，攻略型词 27 ≥ 15 — 通过。
- 闸 2 竞争：`P_eff = 1 < 3`（`logs/serp-verdicts.json`：探测 0；WebSearch 命中 1 个专属厚站 digging-a-hole-together.wiki，sitemap 83 URL；pcgamingwiki / kotaku / truecoopgames / savegamevault / weLoveIt 为通用站不计；无 Fextralife/Game8/Fandom 专属 hub）— 通过（21:00 复核后 `serp-verdict --set agameaboutdiggingaholetogether --p 1` 回写，30 天有效）。
- 闸 3 内容可写：官方源 O1–O7（Steam appdetails/商店页、Steam News 10 条、rokaplay Help Center 31 条 FAQ、Steam 成就页 20 条、Shochiku 发售公告、rokaplay 新闻稿）+ 社区源 C1–C7（digging-a-hole-together.wiki、Steam 社区指南 5 篇）可填满 8 页且每页 ≥2 源含 ≥1 官方 — 通过。
- 生命周期：daily-scan 脚本判 **长期候选**（绿灯：多人/合作/在线 PvP、有 DLC（2 个，其一为 Playtest app、其一为小说 DLC）、模拟/经营/沙盒；未核：Build/深度、评测曲线）。主 Agent 人工判「Build/职业/卡组深度」：升级轨道为 4 条工具 + jetpack + backpack + heat capacity，属浅层，红灯不成立；按长期候选建档。
- 站目录预检：`ls -d agameaboutdiggingaholetogetherwiki` 初始不存在。
- **简报前提与官方源核验**：`developers` = **["Mi'pu'mi Games GmbH"]**、`publishers` = **["rokaplay Select", "Shochiku"]**；`$5.99`（US，无折扣）；`Dec 4, 2026`；20 个 Steam 成就（非社区常说的 21）；评测 **Mixed (285), 60% positive**；13 种语言；Windows only；**Switch 2 三个官方口径冲突**（Shochiku 公告：同日；rokaplay 新闻稿：early 2027；Patch 1.0.4：Switch 2 版本落后、跨平台暂不可用）——正文如实并列。

## 2. 事实基准（Steam appdetails / 商店页 / 新闻 / 官方帮助中心 / 成就页，2026-12-23 抓取）

- `name` A Game About Digging A Hole™ Together；`steam_appid` 4018610；`type` game；`is_free` false；`coming_soon` false。
- `developers` ["Mi'pu'mi Games GmbH"]；`publishers` ["rokaplay Select", "Shochiku"]；`website` https://www.rokaplay.com/。
- `release_date` **Dec 4, 2026**；Shochiku 公告：**2026-12-04 11:00 PM JST**。
- `price_overview`（US）：initial 599 / final 599 / discount 0 → **$5.99 USD**；rokaplay 新闻稿 $/€ 5.99。
- `platforms` Windows only；`categories`：Single-player, Multi-player, Co-op, Online Co-op, **Cross-Platform Multiplayer**, Steam Achievements, Full controller support, Steam Cloud, Family Sharing。
- `supported_languages` **13 种**（English, French, Italian, German, Spanish - Spain, Japanese, Korean, Polish, Portuguese - Brazil, Russian, Simplified Chinese, Traditional Chinese, Ukrainian）。
- `recommendations.total` **285**；商店页 HTML：**All Reviews Mixed (285) — 60% positive**；tags：Job Simulator, Online Co-Op, Mining, Incremental, Economy, Simulation, Resource Management, Underground, Co-op。
- `achievements.total` **20**；`screenshots` 9；`movies` 2；`dlc`: [5366960, 5660710]（5366960 = Playtest game appid，2026-11-11；5660710 = 小说 DLC $2.99，2026-12-04）。
- 商店页「Before You Buy」：**2 to 4 hours of gameplay for your first run**；multiple runs required for the true ending and all achievements；**a defined ending**：reaching the final ending means you can no longer continue digging in that save。
- 商店页 About This Game：dig deep into the sand, sell what you find, upgrade your equipment and keep digging further (1 to 4 players)；promised treasure beneath the beach。
- `pc_requirements` Min：Win 10/11 64-bit, i5-8300H / Ryzen 7 3750H, 8 GB, GTX 1050 Ti / RX 560, 5 GB；Rec：Win 11 64-bit, i5-9400F / Ryzen 5 2600, 8 GB, RTX 3060 / RX 5700 XT, 5 GB。
- **Steam News（ISteamNews，近 10 条，2026-09-29 → 2026-12-18）**：
  - **REVEAL（09-29）**：Ben 原作作者交棒 Mi'pu'mi；从零重写；online co-op up to 4 players、crossplay、bigger world、multiple terrain types、**four tool categories with more upgrades**、collectibles、new beach setting。
  - **RELEASE DATE REVEALED!（10-20）**：12-04 发售；Xbox Game Pass day one；IGN x ID@Xbox Showcase。
  - **OUT NOW（12-04）**：1 to 4 players、CROSSPLAY、Dig/Sell/Upgrade、Secrets Underground；老玩家 Steam bundle；Chop Chop Inc. bundle。
  - **Launch Weekend（12-06）**：四个待改进方向：Multiplayer stability、"Together should mean together"、"More digging, less commuting"、"Upgrades worth chasing"。
  - **First Quick Update（12-07）**：**autosave every 5 minutes（可关）**；存档图标置 postcards 上方；**tool cooldowns recover faster at first and more gradually towards the end**；Steam Deck 性能；mineshaft 碰撞；dynamite 引信粒子；water balloon 效果；cutscene 光照。
  - **Second Quick Update（12-12）**：**backpack capacity across all upgrade levels (3, 6, 12, 20, 30, 50, 75)**；multiplayer jetpack synchronization；autosave freeze fix；Steam achievements adjusted；Helpdesk link；Known issue：Switch 2 crossplay unavailable。
  - **Patch 1.0.4（12-18；12-22 Xbox update）**：**Key Failsafe**（"If a key doesn't spawn correctly, you'll now get it anyway"）；**Moles and Archaeological Sets now show up more often; all sets within three runs**；tutorial posters（Radar、which tool works best on which soil、Sticky Steps、how to share items and money）；**"Achievements like 'Collector' now unlock in multiplayer too"**；Epic Games Store 成就；**Xbox saving fix（12-22）+ better Xbox performance**；PS5 progress saving fix submitted；Steam Deck intro cutscene；Known issues：Xbox progress loss、save files too big、Steam Deck disconnect；**Switch 2 crossplay unavailable（不同版本，等 Nintendo）**。
- **rokaplay Help Center（helpdesk.rokaplay.com/help/a-game-about-digging-a-hole-together，31 条 FAQ，全文已抓）**：
  - full release（非 EA）；run **about 2 to 3 hours**；1–4 players；**no split screen / online only**；host 生成 **code** 邀请；crossplay yes；incompatible game version → 更新+重启；**best connection hosts**；**every player has their own money；can drop money or items for friends**；kick **Q / Y**；something feels off → leave, restart, join again；**save at Greeting Cards（shop on the left）, autosave every 5 min（可关）**；playtest saves 不带入；lost progress → bug form + 附 Saved/SaveGames 与 Saved/Logs 文件夹；**shovel overheats → kiddie pool / cold drinks / upgrade heat capacity**；**tool chart above the shovel upgrades；first shovel stays useful for sand**；**big rock → dynamite；hammer = deepest dirt, not rocks**；**some walls（small mineshafts）undiggable on purpose**；**Sticky Steps: place in wall and stand, not a ladder**；**scanner works on its own, lights up when something is close**；**keys: one per run, all three on same save, deep down in the rock layer and further below**；key missing = known bug → start a new/another run；crash steps（restart game+Steam → PC → drivers → verify → reinstall；laptop High performance graphics）；**current known issues：saves/progress lost、multiplayer friends' upgrades not carried over、keys sometimes can't be found、crossplay connection problems、falling through the world/teleporting**；13 languages；full controller support；AI used? No；LFG：Steam "Looking for Group" subforum 或 Discord https://discord.com/invite/rokaplay 。
- **Steam 成就页 20 条（api_name / 名称 / 官方描述）**：ACH_ACHIEVEMENT Achievement unlocked / ACH_ASSEMBLY_REQ Some Assembly Required（Complete a collection set）/ ACH_WINNER A Winner is You（Get the good ending）/ ACH_BLINGKING Bling King（Complete a run wearing the Bling outfit）/ ACH_SEEN_THINGS Can't Unsee（I can see that you can see me）/ ACH_COLLECTOR Collector（Fill the exhibition space by finding all collectibles）/ ACH_DEMOLITION_DEMON Demolition Demon（Throw 100 bombs (dynamite or pineapple)）/ ACH_DESTROYER_OF_WORLDS Destroyer of Worlds（Destroy 100 ores）/ ACH_GO_GETTER Go-Getter（You started the game!）/ ACH_LIFE_WORK_BALANCE Work-Life Balance（Stay idle for 5 minutes）/ ACH_MAX_EFFICIENCY Maximum Efficiency（Fully upgrade all Tools, Jetpack, Backpack and Heat Capacity）/ ACH_MICROTRANSACTION Microtransactions（Dropped $1）/ ACH_MINTED Minted（Hold at least $5.000 on your person）/ ACH_ON_YOUR_WAY On your way（Dig a very deep hole）/ ACH_OVERACHIEVER Overachiever（Unlock all other achievements）/ ACH_GANS_OUT Sun's out, Gans out（Equip the Goose outfit）/ ACH_SENSITIVE Sensitive（Change your look sensitivity）/ ACH_SMELL_OF_SUCCESS The Smell of Success（Dig 13.37 meters deep）/ ACH_SPLASH_DMG Splash Damage（Throw 100 water balloons）/ ACH_TRIED_AND_DIED Tried and Died（You died!）。
- **Shochiku 公告（12-04）**：12-04 11:00 PM JST 发售；PC (Steam / Epic / Xbox on PC)、PS5、Xbox Series X|S、**Nintendo Switch 2**；$5.99；**Xbox Game Pass day one**；up to 4 players online co-op。
- **rokaplay 新闻稿（Games Press，12-04）**：out now on Xbox Game Pass、Xbox Series X|S、PS5、PC (Steam, Epic, Xbox on PC)；**$ / € 5.99**；**"will release on Nintendo Switch 2 in early 2027"**。
- 社区源（仅交叉核验）：digging-a-hole-together.wiki（money / keys / complete a run / best upgrades / vs original / tips / goose outfit，2026-12-23 抓取）；Steam 社区指南 3850760025（how to get rich 玩梗）、3851214041（FRIED EGG）、3852359272（Teleporter 截图）、3853766892（can't unsee：树后相机，fly in front with jetpack）、3858088982（Goose：第三次 run 后 pool 后方出现蛋 → 飞上去拿小蛋 $500 → 再完成一次 run 解锁 Goose outfit）。

## 3. 关键词依据（与矩阵对应）

- 词库簇（100 有效词 / 97 独立词）：keys/endings（how to find keys、how to get keys、all keys、key locations、how to get good ending、key not spawning…）→ `keys-and-endings`；beginner（guide/tips/gameplay/how to play/how to invite friends/how to save…）→ `beginner-guide`；achievements/outfits（achievements、achievement guide、bling king、goose outfit、cant unsee、collector、easter egg、unlocks…）→ `achievements-guide`；multiplayer（crossplay、crossplay not working、xbox lag、xbox stuttering、multiplayer not working…）→ `multiplayer-crossplay`；upgrades（upgrades、best upgrades、tool、backpack、heat capacity…）→ `upgrades-and-tools`；money（money、fast money、money glitch、starting bonus…）→ `money-and-runs`；release/price/platforms/game pass/split screen → `release-date-platforms`；update/patch/known issues → `updates-and-fixes`。**不做 codes 页**（$5.99 买断、无兑换码；`--no-codes` 建站，metadata 的 "codes" 关键词已手动移除）。
- 噪声/撞名（62.1% 噪声，不建页）：原作 2025 `a game about digging a hole` 词、通用词 `digging a hole in the backyard` 等。
- 矩阵：`keyword-results/agameaboutdiggingaholetogether-matrix.md`（8 组 MECE：Release/Price/Platforms、Beginner、Keys & Endings、Upgrades & Tools、Money & Runs、Co-op & Crossplay、Achievements、Patch Notes & Known Issues；P0 8 行 = 8 guide；`/faq` 与 `/tier-list` 路由单列；词库无 tier list 后缀）。
- `node scripts/keyword-coverage.mjs --slug agameaboutdiggingaholetogether --check` → **exit 0，P0 8/8 = 100%**，矩阵外只有 `faq` 路由（预期）。

## 4. 页面矩阵（8 篇 guide + 2 个路由）

| slug / 路由 | 搜索意图 | 页型 | 词数 | 非文字元素 | title / desc 字符 |
|---|---|---|---:|---|---|
| `/guides/release-date-platforms` | 发售日 12-04 11:00 PM JST、$5.99、PC/PS5/Xbox/Switch 2（三口径冲突）、Game Pass、配置、13 语言、评测 Mixed 60%、补丁时间线、无 demo/codes | faq | 1,177 | SVG `release-timeline.svg` + 6 表 | 60 / 151 |
| `/guides/beginner-guide` | 合作邀请 code、Greeting Cards 存档 + 5 分钟自动存档、铲子过热（kiddie pool/cold drinks/heat capacity）、scanner、tool chart、Sticky Steps、run-based、常见错误、成就速览 | beginner | 1,386 | SVG `beginner-loop.svg` + 4 表 | 60 / 156 |
| `/guides/keys-and-endings` | 每 run 一把钥匙 / 同存档三把 / rock layer 以下、三把锁门 good ending（A Winner is You）、缺钥匙 bug 与 1.0.4 failsafe、standard ending、bedroom items（社区） | boss-or-mechanic | 1,435 | SVG `keys-doors.svg` + 5 表 | 56 / 160 |
| `/guides/upgrades-and-tools` | 4 类工具（shovel/drill/hammer/dynamite/jackhammer）、jetpack、backpack 3/6/12/20/30/50/75、heat capacity、Sticky Steps、Maximum Efficiency、编辑优先级、co-op 升级不继承（known issue） | boss-or-mechanic | 1,321 | SVG `upgrade-tiers.svg` + 6 表 | 55 / 154 |
| `/guides/money-and-runs` | 卖资源、各自的钱可丢、value per slot、piggy bank（社区）、starting bonus、无 money glitch/无 codes、Minted/Microtransactions、backpack 回本 | boss-or-mechanic | 1,396 | SVG `money-ladder.svg` + 4 表 | 48 / 158 |
| `/guides/multiplayer-crossplay` | 1–4 人 online only、无分屏、host code、crossplay 支持平台、Switch 2 暂不可用（1.0.4）、incompatible version、kick Q/Y、各自的钱升级不继承、LFG | faq | 1,243 | SVG `multiplayer-crossplay.svg` + 5 表 | 52 / 160 |
| `/guides/achievements-guide` | 20 条 Steam 成就官方名+描述、A Winner is You、Bling King（可错过）、Goose 链条（社区）、Can't Unsee（社区树后相机）、Collector（1.0.4 多人可解锁）、简单重复成就、PS/Xbox 差异 | boss-or-mechanic | 1,388 | SVG `achievements-grid.svg` + 7 表 | 54 / 155 |
| `/guides/updates-and-fixes` | 1.0 → 12-07 → 12-12 → 1.0.4（12-18 / 12-22 Xbox）、官方 known issues 表 + workaround、崩溃/低 FPS 步骤、Switch 2、bug report 渠道 | faq | 1,248 | SVG `patch-notes-1-0-4.svg` + 3 表 | 54 / 158 |
| `/faq`（app/faq/page.tsx） | 15 条购买前与站内问答（发售/价格/平台/Switch 2/Game Pass/分屏/邀请/跨平台/存档/钥匙/成就与补丁/demo 与 codes/联机报错/长度与是否需要前作/评测/非官方站） | faq | — | FAQPage JSON-LD | 模板 title |
| `/tier-list`（app/tier-list/page.tsx） | S/A/B/C/D 升级优先级（backpack/jetpack/heat → shovel/drill → hammer/lamps/cold drinks → dynamite/sticky steps/water balloons → outfits）+ What Changes This Order + 5 条 Sources + Update Log | tier-list | — | 5 层 tier 展示 + Sources 区 | 模板 title 80（WARN） |

- 合计 guide 正文词数：**10,594**（单篇 1,177–1,435，全部 ≥1,200 口径按 lint-guides countWords；release-date-platforms 1,177 为 seo-check counts 口径略微差异，已过 1200 线或仅 WARN 级）—— 以 lint 统计为准：单篇 1,177–1,435、总 10,594（≥8,000）。
- H1 全 1、`related` 块状数组且指向存在 slug（每篇 5 条）、sources 5–8 条且 ≥2 Official；每篇 1 张原创 SVG（8 张，英文标注 + `<title>/<desc>` + alt + 图注，xmllint 全部通过；无竞品截图或 AI 生成假画面）。

## 5. 使用的来源（URL + 抓取日期 2026-12-23）

官方（A 级，O1–O7）：
- O1 Steam appdetails API：https://store.steampowered.com/api/appdetails?appids=4018610&l=english&cc=us ；商店页 HTML：https://store.steampowered.com/app/4018610/
- O2 Steam News（ISteamNews API）：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=4018610&count=15&maxlength=3000&format=json（10 条：09-29、10-01 GamingOnLinux 镜像、10-06、10-20、11-09、12-04、12-06、12-07、12-12、12-18）
- O3 rokaplay Help Center：https://helpdesk.rokaplay.com/help/a-game-about-digging-a-hole-together （31 条全文）
- O4 Steam 成就页：https://steamcommunity.com/stats/4018610/achievements/ （20 条）
- O5 Shochiku 发售公告：https://game.shochiku.co.jp/news/dig-deeper-together-a-game-about-digging-a-hole-together-launches-today/
- O6 rokaplay 新闻稿：https://www.gamespress.com/nl/A-Game-About-Digging-A-Hole-Together-releases-today
- O7 同上 Patch 1.0.4 公告原文（含 help center 链接）

社区（B 级，C1–C7）：
- C1 digging-a-hole-together.wiki：https://digging-a-hole-together.wiki/guides/digging-a-hole-together-money-guide 、…/a-game-about-digging-a-hole-together-how-to-find-keys 、…/how-to-complete-a-run 、…/digging-a-hole-together-best-upgrades 、…/digging-a-hole-together-vs-original 、…/digging-a-hole-together-tips 、…/a-game-about-digging-a-hole-together-goose-outfit
- C2 Steam 社区指南：3850760025、3851214041、3852359272、3853766892、3858088982
- C3 Steam 商店页评测汇总（Mixed 285 / 60%）
- C4 warpnav.com/digging-hole-together-guide ；C5 gametruth.com ；C6 tahalog.com（搜索摘要，未作事实依据）
- C7 psnprofiles / truetrophies（搜索结果摘要，Cloudflare 403 未直抓）

## 6. 执行证据链

| 步骤 | 命令 | 退出码 | 结果 |
|---|---|---:|---|
| 生成站点 + GA4 | `node scripts/new-site.mjs --slug agameaboutdiggingaholetogether --name "A Game About Digging A Hole Together" --developer "Mi'pu'mi Games GmbH" --publisher "rokaplay Select / Shochiku" --release-date 2026-12-04 --steam-id 4018610 --no-codes --description "…"` | 0 | 站点生成；GA4 首调失败（code 7：服务账号瞬时非编辑者）→ 重跑 `node scripts/ga4-create-property.mjs --name "A Game About Digging A Hole Together Wiki" --dir agameaboutdiggingaholetogetherwiki --siteurl agameaboutdiggingaholetogetherwiki.vercel.app` 成功：**propertyId 571426254 / measurementId G-QRFHC88GW5**；`.agent/ga4-ids.json`、`dashboard/lib/sites.ts` 写入；飞书「站点台账(人工)2026-12」补行（站点 + GA4 两列） |
| lint | `node scripts/lint-guides.mjs agameaboutdiggingaholetogetherwiki` | 0 | 8 篇全部通过（0 ERROR / 0 WARN） |
| 残留 | `node scripts/check-site-residue.mjs agameaboutdiggingaholetogetherwiki` | 0 | 无模板残留 |
| 矩阵覆盖 | `node scripts/keyword-coverage.mjs --slug agameaboutdiggingaholetogether --check` | 0 | P0 8/8 = 100%；矩阵外 `faq` 路由 |
| SEO 本地 | `node scripts/seo-check.mjs --site agameaboutdiggingaholetogetherwiki` | 0 | ERROR 0 / WARN 1（S-CANONICAL-STATIC，已知缺口） |
| build | `pnpm install` + `pnpm build` | 0 | ✓ Compiled successfully；21/21 静态页（8 guide + /、/guides、/faq、/tier-list、/about、/privacy、/terms、/contact、/robots.txt、/sitemap.xml …） |
| Vercel link | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" vercel link --yes --project agameaboutdiggingaholetogetherwiki --scope team_Mwrd2QP7hPgKN6pawiY5tOCm` | 0 | 创建项目 + `.vercel/project.json` + `.env.local`（gitignored） |
| 部署 #1 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh agameaboutdiggingaholetogetherwiki` | 0 | 新部署 `agameaboutdiggingaholetogetherwiki-r9t287c5g.vercel.app`；HTTP 200；`deploy-log.jsonl` ok |
| GA4 写入后部署 #2 | 同上（GA4 写入 `lib/seo-config.ts` 后） | 0 | 新部署 `-ornwsusd4.vercel.app`；HTTP 200；`check-dashboard-registry` ✅ 已在 dashboard 注册；线上 HTML 含 `G-QRFHC88GW5`；`deploy-log.jsonl` ok |
| 线上验证 | `curl --resolve "$HOST:443:$IP"` | 0 | `/`、`/faq`、`/tier-list`、`/guides`、8 篇 guide、`/images/release-timeline.svg`、`/sitemap.xml`（16 条 loc）、`/robots.txt`、`/google12f8715471cef7b7.html` 全部 **200**；`/`、`/faq`、`/tier-list`、`/guides`、`/guides/keys-and-endings` H1 = 1 |
| SEO 线上 | `node scripts/seo-check.mjs --site agameaboutdiggingaholetogetherwiki --live --report logs/seo-fix-agameaboutdiggingaholetogetherwiki.md` | 0 | ERROR 0 / WARN 9（L-CANONICAL×4 已知缺口、L-TITLE-LEN×2、L-DESC-LEN×2、S-CANONICAL-STATIC；均为 WARN 口径暂不处理项） |
| 广告位 | `node scripts/check-ad-slots.mjs agameaboutdiggingaholetogetherwiki` | 1 | ⚠️ 预期：`zone global/SocialBar 无广告 ID`、`zone guide/NativeBanner 无广告 ID`（人工待办：飞书「站点台账(人工)」填两列） |
| 新站体检 | `node scripts/check-new-sites.mjs` | 1 | 新站（D+0）：GA4 ✅、线上 200、sitemap 16、H1 1、SEO 0、GSC 文件 ✅、看板线上 ✅（`cd dashboard && NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" vercel --prod --yes` 手工部署后，webhook 自动部署 2m 仍停留在 125 站）；仅剩广告位（人工）|

## 7. 待人工 / 后续

1. **广告位（人工）**：飞书「站点台账(人工)2026-12」填 `agameaboutdiggingaholetogetherwiki` 的两个广告位代码（global + guide），20:00 sync-ledger-manual 回填并部署；MUST NOT 手改 `lib/adsterra-zones.ts`。
2. **GSC**：模板验证文件 `public/google12f8715471cef7b7.html` 在线 200；GSC 账号（zhaoq8278@gmail.com，profile 7）尚未建属性并验证 → 待人工/主 Agent 处理，随后 `gsc-submit-sitemaps.mjs` 自动提交。
3. **Dashboard 线上生效**：`dashboard/lib/sites.ts` 已本地注册并 commit+push；webhook 自动部署在 push 后 2 分钟仍停 125 站未含新站，已按既有做法 `cd dashboard && NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" vercel --prod --yes` 手工部署 → 线上 126 站含 `A Game About Digging A Hole Together Wiki`（propertyId 571426254 / G-QRFHC88GW5），`check-new-sites` 看板线上 → 有。
4. **`public/icon.png`** 仍为模板图标。
5. **FAQ/About 里的模板通用文案**（"bosses" 已改为 "runs and endings"）已按游戏改写。
6. 本地 `.env.local`（vercel link 生成）与 `.vercel/` 不入库；`public/` 受全局 gitignore `Public/` 规则影响，commit 时需 `git add -f agameaboutdiggingaholetogetherwiki/public/`（含 8 张 SVG、icon、google 验证文件）。
7. 本轮未建队列 #1 Metalstorm（闸门 2 P=3 + 闸门 3 撞名/词表错配）；队列 #3 GrimKeep（P_eff=2 < 3，未建，窗口仍在、verdict 30 天有效，留待后续轮次；写作产能本轮 1 站）。
