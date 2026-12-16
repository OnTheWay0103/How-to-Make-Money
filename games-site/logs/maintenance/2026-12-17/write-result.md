# 旧站维护补页执行结果 2026-12-17（01:12 队列）

队列：`logs/maintenance/2026-12-17/queue.json`（213 条，12 站，PV>100 且状态=加码/维持）

## 已处理（5 个页面级事项，覆盖 12 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| gonefishingwiki | gone fishing difficulty levels（24 曝光，pos 5.0）+ beer bonus（17，4.6）+ how to gamble（16+11，6.6–6.9）+ what does the heart do（15，12.1） | add-section | `/guides/gone-fishing-beginner-guide` | 把原 Difficulty 小节扩为「GONE Fishing Difficulty Levels Explained」：Peaceful / Average Angler / Fishing Veteran / Jeremy Wade / Hardcore 的官方效果（拉力 −10%、初始 MAX tension +15%、JW 最少饵/最短日/+20% 传奇神话概率、Hardcore 强制）；JW 解锁自 1.0 Boss；官方 FAQ +20% 与 9 月 Fish Inflation Act 25% 的数值漂移写明。新增「Beer Bonus」：Beer Score 属 Bait Score 乘区，1 月改递减曲线（首罐 8%）、9 月改 drunk 0–400 每罐 40 至多 +20%、Alcoholic 特长三倍时长、画面可关。新增「How to Gamble Fish」：赌池提示、烹饪与赌博相乘（50→75→750）、Gambler's Doubloon / Gamblers Touch。新增「What Does the Heart Do」：祭坛献心单人免死一次 / 多人复活 1 人、单人离场或使用即消失；补心=6 阶饵（butcher table，bait score 99）与 10-22 JW 禁用→10-28 恢复的补丁史 | 新增 5 行难度对照表 + 4 行 Beer 表（页面原有表保留） |
| voidbreakerwiki | void breaker scream trigger（36 曝光，pos 4.9）+ voidbreaker scream trigger（14）+ scream trigger void breaker（12） | add-section | `/guides/beginner-guide` | 新增 H2「VOID/BREAKER Scream Trigger (SCREAM_TRIGGER.MIC): How the Mic Fire Mode Works」：SCREAM_TRIGGER.MIC 是 corrupted 开火模组，用麦克风输入代替按键开火且仍给属性；须先在武器轮盘选该 fire mode；只监听系统默认输入设备（开发者 liv 原话）；已知 bug（暂停/开背包地图后失效、被禁手雷技能的 corruptor 撞掉后不再恢复、多麦克风/Discord/虚拟设备选错设备）；save-quit-resume 绕过；截至 1.0.11（2026-11-27）补丁未列修复，开发者已记录并「looking for a solution」 | 新增 6 行 Q/A 表（页面原有表保留） |
| voidbreakerwiki | void breaker additional execution（17 曝光，pos 5.7） | add-section | `/guides/weapons-and-unlocks` | 新增 H2「Module Executions: What "Additional Execution" and Repeaters Mean」：execution = 模组可重复效果的层数；重复效果写在模组卡底部（部分模组重复无效）；重复同类模组或插槽 repeater/invoker 工具模组可加层；官方成就 Mod Maxxing「Repeat a module to have 4 or more executions」、HARD RESET「chassis mods… allowing some effects to be repeated」、1.0.11 修 Catalyst Adapter repeater；补「chaos modifier 最多两层重复」的社区规避 | 新增 5 行术语表（页面原有表保留） |
| queensdomainwiki | queens domain initiate emergency shutdown（24 曝光，pos 8.6）+ queens domain emergency shutdown（13，10.1） | add-section | `/guides/ancient-world-walkthrough` | 新增 H2「Initiate Emergency Shutdown: How to Skip a Power Tower Puzzle」：1.01.04（2026-11-06）官方「Added options to make some late game puzzles less frustrating」；社区报告塔顶终端可「activate emergency shutdown」用约 15 金币（15g/15c 两说）跳过 Shock Rifle 点灯谜题，塔计为关闭并推向三塔开门；关机后刷更多无人机；不影响 Ossi 科学家数据终端；同时改写原「two ways out」为三条路并补 FAQ | 新增 5 行报告详情表（页面原有表保留） |
| queensdomainwiki | queens domain money farm（23 曝光，2 点击，pos 9.35） | add-section | `/guides/shop-and-ancient-coins` | 新增 H2「Queen's Domain Money Farm: Best Ancient Coin Routes」：Verdant Hollow 湖畔存档柱（2 只 Orphic Undulacritas 约 7 金、60–70% 掉率；上方 Occultist Manticore 8 金，Epha daggers 更易；传送回存档柱重置不休息）、Siraatsu Castle 前厅（狙击手稳定掉钱、盾女概率 7 金币袋，AOE 武器）、Tower of Knowledge 雕像/书堆（一分钟循环+武器 XP）、卖 Treasure、探索新区域；Extravagant Hourglass / Fossilized Fish 加成；bestiary 查掉落；Petrified Garden 蜈蚣是 Spirit Oil 非金币 | 新增 6 行路线表（页面原有表保留） |

## 跳过（其余 205 行已归组写进 `skips.json`）

- queensdomainwiki 75 行：tower-of-knowledge / silver-skull / endings / bosses / diempo mausoleum / okjubo（Okbujo）等已由现有页/小节覆盖；`tower of wisdom` 为社区对 Tower of Knowledge 的别称（Steam 讨论 11-07），别名 FAQ 留队列；`auto put away items` 无可靠来源留队列；emergency shutdown 与 money farm 本轮已补。
- voidbreakerwiki 17 行：greed test 系列仅一条 Steam 讨论提及「greed test chamber」（Fragmented Zone），无第二独立来源，留队列不编；multiplayer / mods / tips / chaos fragments / entity rifle / trophy 均已有页覆盖；剩余为其他游戏/歧义噪音。
- shiftatmidnightwiki 39 行：deer man/antler guy、norbert、45 位新客、doppelganger 名单、restocking stuck、dentist/detective/controller/mayor 等均已由现有页覆盖；tvtropes 第三方站词；final warning 指向不明留队列；money shift game 错配。
- cpm2wiki 17 行：drag race rewards / coins / money 全由 coins-money-guide 与 beginner-guide 覆盖；20cv vs magnacut 为刀具钢材错配；coin car list/size 无来源。
- ironnestwiki 10 行：scout plane vs star shell 已有 reconnaissance-guide 专节；triangulate/medals/pet cat/size/second mission/tutorial 等均由现有页覆盖。
- gotownwiki 7 行：品牌词与 layout 已覆盖（best-layout-guide）；map size 无官方数据。
- nivalisnightswiki 15 行：photo（photo-mode-snapshot-quest-guide）、honeycomb、network、decoration、retirement party、character creation 等均已有页；cyberpunk 系列为邻接对比词，由 cloudpunk-comparison-guide 覆盖。
- gonefishingwiki 7 行：guide service/richland chambers/texoma 为现实钓鱼服务错配；tips and tricks 由 beginner-guide 覆盖；shark man 由 enemies-guide 覆盖；boss baby 无来源。
- zedzonewiki 9 行：boil water/traits/tips/workshop/map 等已覆盖；does loot respawn 仅有社区讨论（容器不重生、敌人/NPC 重生带物资），无官方原文，留队列；zone by zip code 噪音。
- lunariumwiki 5 行：game map 由 exploration-guide 覆盖；interactive map 无来源；how long to beat golden sun/dusk/for the king 为其他游戏错配。
- psychosleuthwiki 2 行、dragonswordwiki 2 行：现有页覆盖或错配（sotn ring of arcana=Castlevania）。

## 验证证据

- `node scripts/lint-guides.mjs <site> --changed`：3 站 0 ERROR（WARN 均为既有 h1 / 长文 length 提示）
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：3 站 exit 0，ERROR 0（gonefishing 17 WARN / voidbreaker 11 / queensdomain 13）
- `node scripts/check-ad-slots.mjs <site> --live`：3 站 exit 0
- `pnpm build`：3 站 exit 0（gonefishingwiki / voidbreakerwiki / queensdomainwiki）
- 部署：3 站 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh <site>` exit 0，均写入 `logs/deploy-log.jsonl`（脚本打印「alias → 未知」，下方线上复验已证实）
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：
  - gonefishingwiki `/guides/gone-fishing-beginner-guide` HTTP 200、H1=1、命中 "Difficulty Levels Explained" ×4、命中 "What Does the Heart Do" ×6；sitemap 含 gone-fishing-beginner-guide
  - voidbreakerwiki `/guides/beginner-guide` HTTP 200、H1=1、命中 "SCREAM_TRIGGER.MIC" ×16；sitemap 含 beginner-guide
  - voidbreakerwiki `/guides/weapons-and-unlocks` HTTP 200、H1=1、命中 "Module Executions" ×4；sitemap 含 weapons-and-unlocks
  - queensdomainwiki `/guides/ancient-world-walkthrough` HTTP 200、H1=1、命中 "Initiate Emergency Shutdown" ×6；sitemap 含 ancient-world-walkthrough
  - queensdomainwiki `/guides/shop-and-ancient-coins` HTTP 200、H1=1、命中 "Money Farm" ×6；sitemap 含 shop-and-ancient-coins
- 未新增/删除既有 URL（5 个均为原页 add-section），无 301 需求；非文字元素全部为 ≥5 行结构化数据表，未新增图片文件。
- 未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

213 条队列中 12 条由本次 5 个页面级事项覆盖；其余 205 条在 `skips.json` 中按站记录跳过理由（含留队列项：queensdomain tower of wisdom 别名、auto put away items；voidbreaker greed test；zedzone does loot respawn；cpm2 cpm 2 size；gotown map size；nivalis 等）。
