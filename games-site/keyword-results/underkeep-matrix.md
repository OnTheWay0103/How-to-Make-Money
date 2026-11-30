# Underkeep — 页面矩阵（2026-12-01）

> 输入：`keyword-results/underkeep.md`（123 独立词 / 57 攻略型，采于 2026-12-01）。
> 站点：`underkeepwiki`（underkeepwiki.vercel.app）｜Steam appid 2411200｜Rake in Grass｜2026-11-05 发售。
> 规则：`docs/STRATEGY-内容生产.md` 2.1–2.3。一个搜索意图 = 一个内页；同类页同批 ≤5 篇。

## 撞名剔除（先减掉不属于本作的词）

报告里有一批词属于**同名不同实体**，MUST NOT 进矩阵（写进去就是给别人的游戏建页）：

| 词簇 | 实际指向 | 处理 |
|---|---|---|
| `underkeep wow`、`wow the underkeep delve`、`underkeep delve tier 8`、`underkeep sturdy chest(s)`、`wow underkeep chests` | 魔兽世界 Delves（Tier 8 / sturdy chest 是 WoW 术语） | 剔除 |
| `ffxiv underkeep bosses`、`underkeep guide ffxiv` | 最终幻想 14 | 剔除 |
| `underkeep dq6` | Dragon Quest VI | 剔除 |
| `underkeep toriel`、`underkeep undyne` | Undertale 角色 | 剔除 |
| `underkeep map wow`、`underkeep delve wow`、`underkeep delve map` | WoW | 剔除 |
| `underkeep meaning`、`underkeep definition`、`underkeep game engine`、`underkeep game ai` | 词义/技术问，非攻略意图 | 不建页 |

保留词以「词本身 + Steam 商店页/官方公告/社区实测」双向能对上的为准；对不上的（`underkeep best food`、`underkeep summon demon`、`underkeep demon name`、`underkeep best aura` 泛指）降为 P2，等 GSC 有展示再判。

## 分组（MECE）

- **A 入门与流程**：第一次进地下城怎么活下来（含操作、休息/食物、前两小时路线）
- **B 队伍与角色**：七个职业是什么 / 四个人怎么搭配（含种族与开局掷点）
- **C 成长与装备**：技能点怎么花（Build）/ 装备怎么选（武器与要求）
- **D 战斗与 Boss**：Boss 名单、位置、机制与打法
- **E 探索与地图**：区域顺序、地图、传送、秘密
- **F 事实问答**：发售/平台/价格/时长/联机/DLC 等买前问题

（`gameplay`、`general`、`tips` 这类大空类禁用；`underkeep game tips` 归入 A，不单开页。）

## 页面清单

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2） | 目标词数 |
|---|---|---|---|---|---|---|
| underkeep-beginner-guide | underkeep beginner guide / underkeep guide / underkeep walkthrough | 开局四个角色怎么建、前两小时按什么顺序推进、休息/食物/存档/撤退哪些坑最贵 | beginner | P0 | Steam 商店页；官方公告「Almost Ready to Descend」（小地图标记、QoL）；VoidEngineer《Underkeep Player's Guide》（Community，操作与前十条规则）；PC Gamer 上手（Editorial） | 1,500 |
| underkeep-classes-guide | underkeep classes / underkeep characters / underkeep character guide | 七个职业各自的定位、主属性、站位、核心技能与解锁等级；「角色」到底指职业还是可招募 NPC | boss-or-mechanic | P0 | Steam 商店页（四人小队）；官方公告「News from Underkeep: Classes, Races & Skills」；官方补丁 1.0.5/1.0.6（Paladin WIS、Thief 披风改名、Ranger 命中公式）；VoidEngineer 指南（Community） | 1,800 |
| underkeep-best-party | underkeep best party / underkeep best party composition / underkeep best starting party | 四人小队怎么配：前后排、三套可直接抄的阵容、种族与掷点的取舍 | boss-or-mechanic | P0 | Steam 商店页（Pick four adventurers、Synergy is everything）；PC Gamer（种族：human/dwarf/elk/stoneborn/raven/slugman）；VoidEngineer 指南（Community，推荐阵容与种族特性）；mrbunnyban 职业指南（Community，种族属性区间） | 1,800 |
| underkeep-builds-guide | underkeep best build / underkeep best skills / underkeep best wizard skills / underkeep best paladin skills | 每个职业的技能点优先级与 2–3 套成型的 Build（含 1.0.6 洗点后的重规划） | boss-or-mechanic | P0 | 官方补丁 1.0.6（Respec Potion、技能等级限制）；官方补丁 1.0.5（Stoneborn +4 STR、法力回复）；VoidEngineer 指南（Community，技能表 1–5 级）；mrbunnyban 职业指南（Community，逐职业技能评级） | 2,000 |
| underkeep-best-weapons | underkeep best weapons / underkeep items / underkeep best mutation | 武器与装备优先级：Soulcleaver/Oath of Bastion 与属性门槛、远程武器命中、Raven 变异怎么刷 | tier-list | P0 | Steam 商店页（装备与属性、Character Customization 标签）；官方补丁 1.0.5（魔杖切换冷却 bug、Archmage's Seal）；VoidEngineer 指南（Community，213 件装备的完整要求与 Raven 变异表）；mrbunnyban 指南（Community，武器推荐与 STR/DEX/WIS 门槛） | 1,500 |
| underkeep-boss-guide | underkeep boss guide / underkeep bosses / underkeep final boss | Boss 分布在哪、哪些必须打、终盘两个 Boss 的机制与抗性怎么处理 | boss-or-mechanic | P0 | 官方补丁 1.0.4（Gravewood Crypt 重置按钮、Hollowgrave 地图修复）；官方补丁 1.0.5（Korr 战后对话卡死修复）；VoidEngineer 指南（Community，Boss 数值与抗性）；dj《Area Maps》（Community，Boss→区域对应） | 1,800 |
| underkeep-maps-guide | underkeep map / underkeep maps / underkeep secrets map | 世界区域顺序、每区值得回头的地方、传送石与小地图标记怎么用 | boss-or-mechanic | P1 | Steam 商店页（built-in automap）；官方公告「Almost Ready to Descend」（minimap notes）；官方公告「Closer to the Depths」（Underkeep Tower / Swamp / Forgotten gardens 等后期区域）；dj《Area Maps》（Community） | 1,500 |
| faq | underkeep release date / underkeep price / underkeep ps5 / underkeep switch / underkeep multiplayer | 买前事实：发售日、价格、平台（Switch 2027）、时长、单机、语言、手柄、DLC、存档 → 落在 `/faq` 路由页 | faq | P1 | Steam 商店页与 appdetails API；官方公告「Release Date Revealed」；Steam Deck 兼容接口；HowLongToBeat（Community） | 800（路由页） |
| underkeep-faq | underkeep respec / underkeep difficulty / underkeep steam deck / underkeep best ending | 玩法事实问答：能否洗点、难度是否可改、存档与复活、Steam Deck 表现、结局数量 | faq | P1 | 官方补丁 1.0.6（Respec）；官方公告「Closer to the Depths」（难度/多结局）；Steam Deck 接口；Steam 评测（Community） | 1,200 |
| tier-list | underkeep class tier list / underkeep tier list | 七职业强度排序与依据（补丁 1.0.6 口径），落在 `/tier-list` 路由页 | tier-list | P1 | mrbunnyban 职业指南（Community，S/A/B/C 分级）；VoidEngineer 指南（Community，技能数值）；官方补丁 1.0.5/1.0.6（平衡改动） | 900（路由页，不计入首批 8 篇） |
| underkeep-puzzle-solutions | underkeep puzzle guide / underkeep puzzle | 谜题解法索引：Soulforge 四季火盆、Duskhollow 压力板、Mausoleum 入口等 | boss-or-mechanic | P1 | Steam 社区攻略（Community，4 篇单谜题解法）；dj《Area Maps》（Community）；官方补丁 1.0.4（Gravewood 谜题重置） | 1,500 |
| underkeep-endings | underkeep best ending | 三个结局的触发条件与「好结局」怎么走（含 Guardian 是否击杀） | boss-or-mechanic | P1 | 官方公告「Closer to the Depths」（多结局与选择后果）；dj《Area Maps》Undertower 注释（Community）；Steam 评测（Community，3 结局口径） | 1,200 |
| underkeep-food-and-alchemy | underkeep best food / underkeep food | 食物=休息资源、炼金配方与必备药水 | boss-or-mechanic | P2 | 官方补丁 1.0.5（休息回蓝 +30–50%）；官方公告「News From the Depths」（炼金设计）；VoidEngineer 指南（Community） | 1,200 |

## P0 覆盖

P0 六行全部有落地页（`underkeep-beginner-guide` / `-classes-guide` / `-best-party` / `-builds-guide` / `-best-weapons` / `-boss-guide`），覆盖率 100%。P1 的 `tier-list` 已落在 `/tier-list` 路由页，但 `keyword-coverage.mjs` 只把带 `FAQ_ITEMS` 的路由页算作落地页，脚本会报这一行未覆盖（已知口径差异，非缺页）。

## 备注

- 首批交付 8 篇 content 页：上表 P0 六篇 + `underkeep-maps-guide` + `underkeep-faq`；另有 `/tier-list` 路由页。
- `codes` 页不建：买断制、无兑换码，`new-site.mjs --no-codes` 已清掉模板 codes 文案；报告里 `underkeep codes` 的建议词实际返回的是 chest/treasure 类长尾。
- 竞争口径 P=2.5 由主 Agent 复核；本矩阵不做竞争判定。
