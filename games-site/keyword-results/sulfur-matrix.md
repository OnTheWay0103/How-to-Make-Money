# SULFUR — 页面矩阵

> 生成日期: 2026-11-02 | 依据 `keyword-results/sulfur.md`（268 有效词，2026-11-01 采集）
> 站点：`sulfurwiki` → https://sulfurwiki.vercel.app
> 版本口径：**1.0（2026-10-28 发售）**，最新补丁 **1.0.2**（Steam 公告，2026-11-01）
> 竞对：`sulfur.wiki.gg`（官方社区 wiki，≈1,200 页，含 `/zh`）、`w.atwiki.jp/sulfurgame`（日文，不计分）、`wiki.biligame.com/sulfur`（中文，停在 EA 期）
> 差异化：官方 wiki 已有条目式数据，但缺「按 1.0 当前版本重排的优先级 / 流程 / 购前事实」；本站只写**可核验的判定、顺序与取舍**，每个数字标明来源或 `[Unconfirmed]`。

## 一、词库去噪口径

`sulfur` 是通用词，原报告 268 条里约 44% 不属于本作。建站只采用**明确指向本作**的词，并统一加 `SULFUR game` 限定：

| 剔除类别 | 示例词 | 原因 |
|---|---|---|
| Minecraft / 模组 | `sulfur minecraft`、`sulfur update minecraft bedrock`、`sulfur cube minecraft` | 指 Minecraft 的 Sulfur 模组/更新 |
| 化工 / 商品 | `sulfur price per ton`、`sulfur dioxide`、`sulfur hexafluoride`、`sulfur metal` | 化工原料报价 |
| 护肤 / 肠胃 | `sulfur soap`、`sulfur burps`、`sulfur face wash`、`sulfur mask` | 护肤/健康词 |
| 其他游戏 | `sulfur palworld`、`sulfur guide rust`、`sulfur skitter hypixel` | 其他游戏同名内容 |
| 音乐/影视 | `sulfur release date slipknot`、`secrets of sulfur springs` | 同名作品 |

保留词（本作）按页型归入下面五类，分类之间不重叠。

## 二、页型分配（MECE）

| 分类 | 页数（首批） | 说明 |
|---|---:|---|
| 武器改装 | 3 | Oils / Scrolls / Attachments & mods；三者是不同系统，意图不重叠 |
| 区域流程 | 2 | Town / Castle；各回答「怎么进、打什么、拿什么、注意什么」 |
| Boss | 1 | St. Lucia（Castle 区域 Boss） |
| 新手 | 1 | 第一次下潜到第一次回城 |
| 购前事实 / FAQ | 1 | 发售、价格、平台、联机、**为什么没有兑换码** |

分类外不放 `gameplay` / `general` / `tips` 这类大空类；未做的区域、Boss、系统放进 P1/P2，不混入首批。

## 三、页面清单

| 优先级 | 页面 slug | 页型 | 目标搜索词（来自词库） | 搜索意图 / 要回答什么 | 素材源（详见 `sulfur-sources.md`） | 站内互链 |
|---|---|---|---|---|---|---|
| P0 | `oils-guide` | 核心机制 | sulfur oil guide · sulfur wiki oils · sulfur oil tier list · sulfur best oils | 「油是什么、怎么装、哪些值得留、惩罚怎么抵消」 | S1 Steam 商店页（官方）+ S2 1.0 公告（官方，新增 Muzzle Velocity 油）+ S12 官方 wiki Oils + S13 Enchantments + S14 9to5gaming（Editorial） | scrolls-guide / attachments-and-mods-guide / beginner-guide |
| P0 | `scrolls-guide` | 核心机制 | sulfur scroll guide · sulfur wiki scrolls · sulfur scroll combinations · sulfur steam scroll | 「卷轴和油有什么区别、一级/二级卷轴怎么合、一张卷轴怎么选」 | S1 + S2（官方，完整附魔矩阵 + 5 张新组合卷轴）+ S13 官方 wiki Enchantments（含组合表）+ S22 Fex Shuen | oils-guide / attachments-and-mods-guide / st-lucia-boss-guide |
| P0 | `attachments-and-mods-guide` | 核心机制 | sulfur weapon mods · sulfur wiki guns · sulfur attachments · sulfur gun build · sulfur best attachments | 「枪口/瞄具/激光/枪机怎么配、拆装规则、和油/卷轴如何叠加」 | S1 + S2（官方，60+ 枪械）+ S14 官方 wiki Attachments + S15 Weapons + S21 Ralphie + S14 9to5gaming（Editorial） | oils-guide / scrolls-guide / town-walkthrough |
| P0 | `town-walkthrough` | 区域流程 | sulfur town guide · sulfur town boss · sulfur how to unlock town · sulfur town secrets | 「Town 怎么进、Black Guild 怎么打、三个 Cardinal 怎么过、能买什么」 | S16 官方 wiki Town + S6 1.0.2（官方，Town 关卡生成修复）+ S11 Gameplay + S18 官方 wiki Black Guild Cardinal | castle-walkthrough / beginner-guide / attachments-and-mods-guide |
| P0 | `castle-walkthrough` | 区域流程 | sulfur castle guide · sulfur castle boss · sulfur unlock castle · sulfur castle secrets | 「Castle 怎么进、六个敌人怎么处理、St. Lucia 前怎么准备」 | S17 官方 wiki Castle + S7 0.19.5（官方，Church 直达 Castle 捷径）+ S18 官方 wiki St. Lucia + S15 Weapons | st-lucia-boss-guide / town-walkthrough / oils-guide |
| P0 | `st-lucia-boss-guide` | Boss | sulfur saint lucia boss · sulfur lucia boss guide · sulfur castle boss · sulfur boss guide | 「St. Lucia 二阶段怎么打、火/黑暗怎么处理、掉什么」 | S18 官方 wiki St. Lucia（含 HP/抗性/掉落）+ S8 0.18.5（官方，Lucia 战小怪从阳台跳下）+ S6 0.19.10（官方，Lucia boss 音乐修复） | castle-walkthrough / scrolls-guide / oils-guide |
| P0 | `beginner-guide` | 新手 | sulfur beginner guide · sulfur beginner tips · sulfur how to play · sulfur progression guide | 「第一次下潜该带什么、怎么回城、死亡损失什么、先升什么」 | S11 官方 wiki Gameplay + S20 The Church / Currencies / The Amulet + S21 Ralphie + S1 Steam 商店页 | oils-guide / town-walkthrough / sulfur-faq |
| P0 | `sulfur-faq` | FAQ | sulfur game faq · is sulfur multiplayer · sulfur game release date · sulfur game price · sulfur codes · sulfur steam deck | 「买之前要确认的事实 + 为什么 SULFUR 没有兑换码」 | S1 Steam appdetails（官方）+ S2/S3 1.0 公告（官方）+ S9 50 万销量/全平台公告 + S11 Gameplay | beginner-guide / town-walkthrough / castle-walkthrough |

> P0 行 = 8，全部有目标词、搜索意图、≥2 源且 ≥1 官方。首批 8 页落地后 P0 覆盖率 = 100%。

## 四、P1 / P2 候选（按数据再加，不混入首批）

| 优先级 | 页面 slug | 页型 | 目标搜索词 | 搜索意图 | 素材源 |
|---|---|---|---|---|---|
| P1 | `caves-walkthrough` | 区域流程 | sulfur caves guide · sulfur caves secrets · sulfur how to unlock forest | 第一区域 7 关、第 4 关存档点、第 7 关 Cousin | 官方 wiki Caves + Cousin + S11 |
| P1 | `cousin-boss-guide` | Boss | sulfur boss 2 · sulfur second boss · sulfur cousin boss | Cousin 泥潭阶段、50%/15% 召唤、穿透武器 | 官方 wiki Cousin + S11 |
| P1 | `sewers-walkthrough` | 区域流程 | sulfur sewers guide · sulfur sewer boss · sulfur unlock sewer | 第三区域、水下战斗、Poisoned 用水解除 | 官方 wiki Sewers + S11 |
| P1 | `hedge-maze-guide` | 区域流程 | sulfur maze guide · sulfur hedge maze · sulfur maze secrets | 第四区域、Amalgamation 不可常规击杀、沿墙走法 | 官方 wiki Hedge Maze + Corrupted Amalgamation |
| P1 | `dungeon-guide` | 区域流程 | sulfur dungeon guide · sulfur dungeon boss | 第五区域、Novanian Guard 头盔弱点 | 官方 wiki Dungeon + Novanian Guard |
| P1 | `forest-guide` | 区域流程 | sulfur forest guide · sulfur how to unlock forest | 第七区域、Craw 敌人、墓地/房屋 POI | 官方 wiki Forest |
| P1 | `desert-guide` | 区域流程 | sulfur desert guide · sulfur how to unlock desert | 第九区域、Hellshrew、沙尘需要倍镜 | 官方 wiki Desert |
| P1 | `cooking-and-recipes-guide` | 核心机制 | sulfur cooking guide · sulfur recipe guide · sulfur food items | 烹饪站、配方解锁、回血效率 | 官方 wiki Gameplay / Recipes |
| P1 | `currencies-and-progression-guide` | 核心机制 | sulfur progression guide · sulfur unlocks · sulfur stamps | SULF Coins / Stamps / Church 升级 / 服务涨价重置 | 官方 wiki Currencies / Arthur / Telia |
| P1 | `achievements-guide` | 核心机制 | sulfur achievement guide · sulfur steam achievements | 131 个成就的分类与易漏项 | Steam appdetails + 官方 wiki Achievements |
| P1 | `weapon-tier-list` | Tier List | sulfur weapon tier list · sulfur gun tier list · sulfur best weapon builds | 按 1.0 数据排武器优先级（编辑判断 + 可核验基础伤害） | 官方 wiki Weapons + 1.0 补丁 |
| P2 | `status-effects-guide` | 核心机制 | sulfur status effects · sulfur oily · sulfur burning | Oily/Burning/Poisoned/Petrified 等状态 | 官方 wiki 状态页（部分 Archived，标注 Community/Unconfirmed） |

## 五、边界说明（为什么这么做）

1. **不做 codes 页。** 本作是 $29.99 买断制、无内购、无兑换入口（Steam appdetails，2026-11-02）；词库 Codes 类为 0。FAQ 页第一段直接回答「SULFUR 没有兑换码」，不编造任何码。`sulfur.wiki.gg` 的兑换码搜索结果也全部是非本作页面。
2. **不做 `tier-list` 静态页的首批排名。** 词库里的 `sulfur weapon tier list` 词量足够，但 1.0 刚发售 5 天，社区梯度的样本仍薄；首批先把「系统怎么运作」写扎实，P1 再用可核验的基础伤害与补丁改动做编辑判断，避免编造强度。
3. **不写「Patch X.XX」版本声明。** 只引用 Steam 官方公告日期与补丁号（1.0.0 / 1.0.1 / 1.0.2），不预测未来版本。
4. **数值口径。** 官方 wiki 的 HP/伤害/价格原样引用并注明 wiki 抓取日期；社区文章（9to5gaming）只用于交叉确认「拆装流程」，不引用其物品数值。无法核验的写 `[Unconfirmed]`。
5. **区域页只做 Town / Castle。** 两者是首批搜索词最集中、且与 St. Lucia 主线强相关的两个区域；Caves 作为新手页的一部分讲，不单独开页，避免与 `beginner-guide` 争同一意图。后续 P1 再拆。

## 六、互链与分类

- 分类层：`/guides`（全部，按 category 标签）、`/faq`
- 每个内页 ≥3 条站内上下文内链，锚文本描述目标页
- `version` 统一写 `1.0.2`（当前补丁，2026-11-01）；FAQ 写 `1.0`
- 所有页面 `updated: '2026-11-02'`，`related` 用块状数组，`sources` ≥1 条 `Official`

## 七、落地检查

- P0 行 = 8（8 篇 guide），全部有明确目标词与意图 ✅
- 每页 ≥2 个独立来源且 ≥1 官方 ✅（见 `sulfur-sources.md` 逐页对照）
- 词库覆盖：Weapons/Gear + Oils/Scrolls → 3 页武器改装；Boss/Characters → St. Lucia + Town/Castle；Guide/Beginner → 新手页；Info/发售平台 + Co-op → FAQ
- 明确排除：Minecraft/化工/护肤词、codes 页、逐物品数据库页（官方 wiki 已覆盖，无原创价值）
