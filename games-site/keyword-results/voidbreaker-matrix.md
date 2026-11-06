# VOID/BREAKER — 页面矩阵（词 → 页 → 意图 → 素材源 → 优先级）

> 生成日期：2026-11-06 | 依据：`keyword-results/voidbreaker.md`（89 条有效词，采集 2026-11-05）
> 游戏：**VOID/BREAKER**（Steam appid 2615540，Stubby Games 开发 / Playstack 发行，2026-11-04 发售 1.0，Action / Adventure / Indie，**PC / PS5 / Xbox Series X|S 单机**）
> 一手核对（2026-11-06）：Steam appdetails `cc=us` → $17.99（原价 $29.99）、2,665 条评测、`Single-player`、完整手柄支持、Steam 成就 / 云存档；**PS Store `concept/10013733`** → `Platform: PS5`、11/4/2026、$29.99、PS5 Pro Enhanced、PS Plus Premium 2 小时试玩；**Xbox Store `9N9K5QP9G3GL`** → Xbox Series X|S / PC / Cloud Gaming / Handheld、Xbox Play Anywhere、含于 Game Pass Premium / PC Game Pass / Ultimate；开发商官网 Buy now 链 Steam / PlayStation / Xbox / Epic
> ⚠️ **Steam `platforms` 字段只描述 Steam 那个版本，不是全平台结论**（2026-11-06 主 Agent 据它错判「只有 PC、无主机版」，被建站协调员用四份官方源驳回；Steam 页面上确实只写 Windows，PS5/Xbox 版本各自有官方商店页）
> 素材源编号见 `keyword-results/voidbreaker-sources.md`（建站协调员开工前先写这个文件）

## 结论

**可建，首批 6 页。**

需求侧已知的硬约束：攻略型词占比 22.8%（< 30%）→ 需求封顶 3 分；`Info/发售平台` 一类占 89 条里的 50 条，
所以首批不能全是攻略页——FAQ 页承接最大的一簇意图（ps5 / xbox / release date / demo / price / steam deck），
其余 5 页承接 boss / unlock / tier list / guide 四簇。

## 风险（建站前必须知道）

| 项 | 实测 | 影响 |
|---|---|---|
| 平台 | **PS5 / Xbox Series X\|S / PC 三平台同日发售**（PS Store + Xbox Store + 官网 Buy now + 1.0 补丁「PS5 adaptive trigger support」四条独立官方源互证）；Steam 页面只列 Windows 是**该商店版本**的属性 | `ps5` / `xbox` / `game pass` 三类词按官方口径答「有」，MUST NOT 写成「只有 PC」；PS4 / Xbox One **没有**版本，这一条要写明 |
| 发售状态 | 2026-11-04 已发售，D+2 | 「首发折扣 $17.99（原价 $29.99）」是限时事实，MUST 标日期，MUST NOT 写成永久价 |
| 兑换码 | 买断制、无兑换码（`--no-codes` 已建） | 不做 codes 页；`void breaker minecraft` / `voidbreaker osrs` 等是撞名噪声，MUST NOT 引用 |
| 竞对 | `P = 2.0`（含 `voidbreaker.wiki` 一厚 + 两薄） | 竞对可作**需求存在**证据，MUST NOT 作事实来源 |
| 数据新鲜度 | 游戏上线 2 天，社区数值（掉落率 / 伤害）几乎没有可核验来源 | MUST NOT 编造数值；拿不到就写「官方未公布」，或用官方公告原文 |

## P0（首批必建，6 页）

| 页面 slug<br>页面标题 | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 素材源要求 | 目标词数 |
|---|---|---|---|---|---|
| `beginner-guide`<br>VOID/BREAKER Beginner Guide: Movement, Gun Modding and Your First Runs | `void breaker guide`、`void breaker walkthrough`、`void breaker beginner guide` | 第一次进游戏：循环怎么跑、移动/闪避手感、枪械改装怎么开、前两小时该点什么 | beginner | ≥2，≥1 官方（商店页 + 公告） | 1,400 |
| `weapons-and-unlocks`<br>VOID/BREAKER Weapons & Unlocks: Shotgun, SMG, Pickaxe and Gun Modding | `void breaker unlock weapons`、`unlock shotgun`、`unlock smg`、`pickaxe`、`void breaker build` | 枪怎么解锁、改装件（mods）怎么装、霰弹枪/SMG 的解锁路径、镐子干什么用 | boss-or-mechanic | ≥2，≥1 官方 | 1,500 |
| `bosses-guide`<br>VOID/BREAKER Boss Guide: First Boss and Zone 1 Boss | `void breaker boss`、`first boss`、`zone 1 boss`、`characters` | 第一个 boss 与第一区 boss 的打法、阶段、躲什么；「characters」搜的是谁 | boss | ≥2，≥1 官方 | 1,400 |
| `tier-list`<br>VOID/BREAKER Tier List: Best Weapons, Mods and Builds | `void breaker tier list`、`weapon tier list`、`meta`、`meta progression`、`best build` | 武器/改装件排序与理由；meta 进度（局外成长）是什么 | tier-list | ≥2，≥1 官方；排序 MUST 写明依据，MUST NOT 伪造使用率 | 1,400 |
| `faq`<br>VOID/BREAKER FAQ: Release Date, Platforms, Demo, Price and Steam Deck | `ps5`、`xbox`、`release date`、`demo`、`price`、`steam deck`、`game pass`、`steam charts` | 一页答完平台/价格/试玩/掌机/Game Pass 全部事实问题 | faq | ≥2，≥1 官方 | 1,600 |
| `achievements-guide`<br>VOID/BREAKER Achievements Guide: Full List and How to Unlock | `void breaker achievement guide`、`trophy guide` | 成就清单与达成条件；拿不到的写「官方未公开」 | faq | ≥1 官方（Steam 成就列表）＋社区 | 1,200 |

**总量**：6 页 × ≈1,417 词 ≈ **8,500 词**，过「首批 ≥8,000 词 / 5 类页型」门槛。

## 不做（写进站内不做，避免下次重复判断）

- **codes 页**：买断制无兑换码（`--no-codes` 已建）
- **独立 console 页**：三平台事实并入 FAQ 即可，`ps5`/`xbox` 词的量还不够单开一页（D+30 看 GSC 进词再定）
- **multiplayer 页**：三个平台的商品页都只列 Single player，做这页等于编
