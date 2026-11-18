# Backrooms: Code Yellow — 页面矩阵

> 建站任务：BUILD-2026-11-19-backroomscodeyellow
> 词表来源：`keyword-results/backroomscodeyellow.md`（2026-11-19 采集，独立词 37 / 攻略型词 38）
> 竞争基线：`P_eff = 1`（专属竞站 `backrooms-code-yellow.wiki` 为模板式 196 URL，guide/entities/levels/map 四类页面互相换词，未引用官方补丁）
> 分工原则：官方词（release / console / crossplay / price / mods）收敛到 1 页 FAQ；8 页攻略只写「第一班怎么活、怎么联机、实体怎么处理、任务怎么交、东西怎么用、路怎么认」这些玩家真在问的玩法问题。

## 分组（MECE）

- **S1 开局与联机**：第一班流程、1–6 人联机
- **S2 威胁**：实体行为与反制
- **S3 任务与 NPC**：任务/资金经济、Lost Employee 救援
- **S4 装备与地图**：道具用途、程序化地图与回程
- **S5 事实问答**：发售/平台/价格/联机限制/FAQ

## 内页清单

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2） | 目标词数 |
|---|---|---|---|---|---|---|
| beginner-guide | backrooms code yellow beginner guide | 第一班做什么：核心循环、操作、任务、存盘、撤离、早期最容易亏时间的错误 | beginner | P0 | A: Steam 商店页 + Steam 新闻 Patch #10/#17；C: Steamyze 评测分析 | 1,500 |
| how-to-play-with-friends | backrooms code yellow multiplayer / how to play with friends | 怎么开房、怎么邀人（Patch #9 后必须存档→退到菜单→开房→读档→邀请）、分工、单人可行性 | beginner | P0 | A: Steam 商店页 categories + Patch #9 + Patch #17；B: 竞站 multiplayer 页（Community） | 1,400 |
| entities-and-stuns | backrooms code yellow entities / monsters | 官方确认的实体行为（抓取、堵门、速度调整、拳击软/硬眩晕）与逃生顺序；社区分类只作社区说法 | boss-or-mechanic | P0 | A: PATCH PUNCH 'EM UP + Patch #6/#14/#15/#16；B: 竞站 entities 页（Community） | 1,500 |
| lost-employee-rescue | backrooms code yellow lost employee | 找到 hazmat employee 并带它回 lab；Patch #6/#10/#13/#16 修过哪些相关 bug、卡住时怎么办 | boss-or-mechanic | P0 | A: Patch #6/#10/#13/#16 + Quick Patch (Load Game)；C: Steamyze 评测分析 | 1,300 |
| tasks-and-funding | backrooms code yellow money / funding / tasks | 任务类型、footage 交 dropbox、research data、end day、资金怎么变成下一班装备 | boss-or-mechanic | P0 | A: Steam 商店页 + Patch #4/#10/#12；B: 竞站 walkthrough（Community） | 1,500 |
| items-and-tools | backrooms code yellow items / camera / med syringe | tripod camera、tape、med syringe、cardboard cutout、家具/门各自解决什么问题 | boss-or-mechanic | P0 | A: Patch #3/#7/#8 + med syringe 补丁 + 商店页；C: Steamyze 评测分析 | 1,400 |
| map-and-navigation | backrooms code yellow map / map size / levels | 世界是程序化生成、官方没有关卡清单；怎么用地标回 lab；基地建设路线图现状 | boss-or-mechanic | P0 | A: Steam 商店页 + 2026-10-10 基地建设公告 + Quick Patch (Load Game)；B: 竞站 map 页（Community） | 1,400 |
| faq-guide | backrooms code yellow release date / console / ps5 / xbox / crossplay / price / mods / steam deck / size / discord | 发售日、平台、价格、跨平台、联机、Mod、Steam Deck、容量、官方 Discord | faq | P0 | A: Steam 商店页 + appdetails + 官方 Discord 公告；C: Steamyze 评测分析 | 1,400 |

## 路由页（不计入 8 篇攻略，但必须填实）

- **`/tier-list`** — 目标词 `backrooms code yellow tier list` / `what to buy first`；意图：第一班到第三班「先保什么」的优先级排序（不是角色强度榜）；页型 tier-list；P0；素材 A: Steam 商店页 + Patch #3/#4/#7/#8/#9/#11/#12；C: Steamyze；目标 600 词。
- **`/faq`** — 目标词 `backrooms code yellow faq`；意图：与 faq-guide 不重复，只放购买前事实问答；页型 faq；P0；素材 A: Steam 商店页 + appdetails + 官方公告；目标 800 词。

## P0 覆盖口径

- P0 行 8 行 = 8 篇 `content/guides/*.md`，逐行 1:1 落地，slug 同名。
- 每个 slug 的 `keywords` 数组必须包含本行「目标搜索词」的实词，便于 `scripts/keyword-coverage.mjs` 复核。
- 信息词（console / ps5 / xbox / crossplay / price / mods / steam deck / size / discord）全部收敛到 `faq-guide` 与 `/faq`，MUST NOT 拆成多篇空页。
