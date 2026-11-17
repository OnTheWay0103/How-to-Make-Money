# Killer Bean — 页面矩阵（首批 8 页）

> 站点：`killerbeanwiki` · 游戏：Killer Bean（Steam appid 1597080，Early Access，2026-06-08）
> 关键词依据：`keyword-results/killerbean.md`（采集 2026-11-18：独立词 249 / 攻略型 57 / 噪声 0.8% / 品类 shooter）
> 本站由 `new-site.mjs --no-codes` 生成：买断制、无兑换码系统，**不建 codes 页**。
> 矩阵口径：`docs/STRATEGY-内容生产.md` 第二节；一个搜索意图 = 一个内页。

## 一、MECE 分组与页面清单

分组按「玩家处在哪个决策阶段」划分，互不包含：**上手 → 战斗 → 内容 → 世界 → 联机 → 购买**。

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，≥1 官方） | 目标词数 |
|---|---|---|---|---|---|---|
| `beginner-guide` | how to play killer bean；killer bean game explained；killer bean guide；killer bean tips | 前 2 小时怎么玩：核心循环、四种模式怎么选、难度、钱与常见错误 | beginner | P0 | A：Steam 商店页（Key Features / EA FAQ）；A：Steam 新闻 2026-10-20 City Sandbox；B：GameWiki 概览；C：Game Atlas 评测 | 1,350 |
| `controls-settings-guide` | killer bean controls；killer bean controller support；killer bean settings；killer bean setup for pc；killer bean steam deck | 键位/手柄/改键、第一与第三人称切换、画质与性能设置、Steam Deck 现状 | boss-or-mechanic（系统） | P0 | A：Steam 社区开发者键位帖（2024-07-14/17/26）；A：Steam 商店页（Partial Controller / DualSense / Steam Cloud）；A：Steam 新闻 v0076 + v0072；C：Game Atlas 评测（操控与性能） | 1,350 |
| `weapons-combat-guide` | killer bean weapons；killer bean guns；killer bean melee；killer bean skills；killer bean abilities | 武器与战斗系统怎么运作：枪械拾取、近战/刀、手雷、dive 慢动作、Breakdance、随机武器技能 | boss-or-mechanic | P0 | A：Steam 商店页（Randomized weapon skills / ragdoll / vehicles）；A：Steam 新闻 2026-08-15 Multiplayer PvP；A：Steam 新闻 v0072 + v0070；B：GameWiki（确认未公布武器名） | 1,350 |
| `campaign-bosses-guide` | killer bean game walkthrough；killer bean walkthrough；killer bean boss；killer bean all deaths | 战役是什么结构、4 Boss + 4 Mini Boss 已确认到什么程度、Shadow Bean 战怎么准备（不编 Boss 名） | boss-or-mechanic | P0 | A：Steam 商店页（4 Bosses / 4 Mini Bosses / Shadow Beans）；A：Steam 新闻 v0073 + v0070（Mission 1–5、8、9 证据）；B：GameWiki（确认无公开 Boss 名） | 1,350 |
| `characters-factions-guide` | killer bean characters；killer bean game characters；killer bean all characters；killer bean characters names | 游戏里到底有哪些角色/阵营；哪些是游戏机制、哪些只是电影设定；Jet Bean 只是路线图 | boss-or-mechanic（角色） | P0 | A：Steam 商店页（Shadow Agency / Shadow Beans / 4 Factions / Jet Bean roadmap）；A：Steam 新闻 2026-10-20（Shadow Bean 与 Killer Car）；B：GameWiki（阵营与可玩角色） | 1,350 |
| `maps-game-modes-guide` | killer bean game modes；killer bean game map；killer bean map；killer bean conquest；killer bean battle arena | Campaign / The Party / Battle Arena / Conquest / City V2 / 联机 10 图分别是什么、4 生物群系与程序生成怎么运作 | boss-or-mechanic（模式） | P0 | A：Steam 商店页（模式与 4 biomes）；A：Steam 新闻 2026-10-04 Open World City、2026-10-20 City Sandbox、2026-08-15 Multiplayer；A：Steam 新闻 v0076/v0072b | 1,350 |
| `multiplayer-coop-guide` | killer bean multiplayer；does killer bean have multiplayer；is killer bean online multiplayer；killer bean co op；killer bean game co op | 现在能不能联机、PvP 怎么玩、有没有合作模式、P2P/服务器与人数限制 | faq（联机专题） | P0 | A：Steam 新闻 2026-08-15 Multiplayer PvP；A：Steam 商店页（Multi-player / PvP / Online PvP；co-op roadmap）；A：Steam 新闻 v0070（主持人与 bot）；B：GameWiki | 1,350 |
| `faq-platforms-guide` | killer bean release date；killer bean price；killer bean ps5；killer bean console release；killer bean steam；killer bean steam achievements | 发售日、价格、平台、EA 时长、更新节奏、存档、成就、语言、配置、口碑 | faq | P0 | A：Steam 商店页 + appdetails（价格/平台/配置/评价计数/EA FAQ）；A：Steam 新闻（更新节奏与路线图）；C：Game Atlas / HitPointReviews（口碑） | 1,300 |

> 合计目标词数 ≈ 10,750，满足首批 ≥8,000、单页 ≥1,200。实际词数见各页 lint 输出。

## 二、为什么是这 8 页（与关键词报告的对应）

- **P0 100% 落地**：报告里带页型标注的攻略向词（Beginner 1 条、Boss/Characters 11 条、Weapons/Gear 相关 4 条、Maps 2 条、Settings/Controls 1 条、Co-op/Multiplayer 6 条、FAQ 95 条）都能落到上述 8 页；`killer bean tier` 落到站内 `/tier-list`。
- **不按「看起来完整」建页**：报告里没有独立成规模的「合成 / 掉落 / 装备强化」词簇，不建对应页；`mods` 只有 1 条且商店无 Workshop 分类，不建 mods 页。
- **Boss 页的证据边界**：商店页只公布「4 Bosses and 4 Mini Bosses」，没有 Boss 名；社区 wiki（GameWiki）同样不列名字。该页因此写「已确认的结构 + 可用工具 + 准备清单」，MUST NOT 编 Boss 名。
- **联机页的事实边界**：PvP 已上线（2026-08-15），合作模式只在 EA 路线图；页面必须把两者分开，不能把 roadmap 写成现有功能。

## 三、Codes 决策（--no-codes）

| 关键词 | 决策 | 理由 |
|---|---|---|
| killer bean steam code | **不建页** | 买断制 $14.99，无兑换码/激活码系统；关键词是「Steam key 购买」意图，不是 codes 页意图。FAQ 里一句话说明即可。 |
| killer bean steam key | **不建页** | 同上，指向 Steam 商店购买。 |

## 四、不做的意图（电影 / 周边 / 梗图）

以下词在 Suggest 里量不小，但与「游戏攻略」无关；做成攻略页会拉低站点主题相关性，**首批全部不做**：

| 意图簇 | 代表关键词 | 为什么不作攻略页 |
|---|---|---|
| 电影观看/资料 | killer bean forever、killer bean movie、killer bean forever where to watch、killer bean movie cast、killer bean movies in order、killer bean forever rotten tomatoes | 影视意图，不是游戏机制；本站无影视资料授权与素材 |
| 家长指引/分级 | killer bean parents guide、killer bean forever parents guide、killer bean imdb parents guide、killer bean age | 影视分级意图；游戏内容描述只有 Steam 的「frequent violence between coffee bean characters」 |
| 周边/玩具 | killer bean toy gun、killer bean plush、killer bean action figures、killer bean gun toy amazon、killer bean car toy | 电商意图，无联盟链接与库存数据 |
| 图片/梗 | killer bean wallpaper、killer bean gif、killer bean meme、killer bean dance、killer bean good morning | 图片/梗内容，无攻略价值 |
| 同人/模型 | killer bean gun 3d model、killer bean gun drawing、killer bean gun in real life | 创作/模型意图，不是游戏内武器数据 |
| 食谱/食物 | killer bean recipes、killer beans recipe、killer coffee beans review | 同名食物噪声（报告已列噪声） |

> 电影角色与游戏角色的区分写进 `characters-factions-guide` 的一节，但**不单独建电影页**。

## 五、长尾覆盖与后续（D+30）

- 首批 P0 覆盖：8/8。
- D+30 候选（需 GSC 展示证据再建）：`killer bean update` / `killer bean patch`（补丁历史页）、`killer bean city sandbox`（城市沙盒专题）、`killer bean best skills`（技能优先级，需官方/社区数据）、`killer bean steam deck`（若 Deck 验证状态变化）。
- 未覆盖但保留在矩阵的长尾：`killer bean console release`、`killer bean ps5` 目前只有 FAQ 一节承接；若 GSC 出现稳定展示，再拆平台专题页。
