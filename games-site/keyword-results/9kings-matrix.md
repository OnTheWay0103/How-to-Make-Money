# 9 Kings — 页面矩阵（首批 8 页）

> 生成日期：2026-11-14 ｜ 词表：`keyword-results/9kings.md`（259 有效词 / 250 独立词）
> 素材：`keyword-results/9kings-sources.md`
> 站：`9kingswiki/`（https://9kingswiki.vercel.app）｜ 游戏：9 Kings（appid 2784470，1.0 于 2026-11-12 发售）
>
> **本批不建 codes 页**：游戏没有 redeem codes（建站时按 `--no-codes`）。
> 词表里唯一的 codes 词 `9 kings steam code` 是「怎么在 Steam 买/激活」的购物意图，不是兑换码，
> 已并入 FAQ 页（价格/购买）处理，不单独立页。

## 分组口径（MECE）

按「玩家要解决的事」分层，一层只回答一类问题，不互相包含：

| 组 | 回答的问题 | 对应页 |
|---|---|---|
| A 上手 | 前两小时怎么玩、什么先做 | `9kings-beginner-guide` |
| B 选王 | 9 个国王各自怎么打、先玩谁 | `9kings-kings-guide` |
| C 流派 | 一个 run 的 build 怎么组、哪些「broken」 | `9kings-best-builds` |
| D 卡牌互动 | 卡与卡、卡与地块怎么叠（含站位） | `9kings-card-synergies` |
| E 元系统 | Royal Decree 与 Perk 怎么选、怎么解锁 | `9kings-decrees-perks` |
| F 多人 | 异步 PvP 怎么运作、排位/赛季/联机误区 | `9kings-multiplayer-guide` |
| G 终局与秘密 | 隐藏 boss、无尽、Quest/Daily、宝物 | `9kings-secret-bosses` |
| H 版本与购买 | 1.0 改了什么、值不值得买、后续怎么更新 | `9kings-1-0-update-guide` |

不允许出现的分类名：`gameplay` / `general` / `tips` / `guids`。词表里落在「待定」的通用词
（`9 kings`、`9 kings game`、`9 kings wiki`、`9 kings gameplay`）不单独占页，由首页与 A 组承接。

## 首批页面（P0，8 页 + 2 个模板页）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2） | 目标词数 |
|---|---|---|---|---|---|---|
| `9kings-beginner-guide` | 9 kings beginner guide | 第一次进游戏该点什么：33 年一局的循环、地块/base/手牌是什么、前 3 年做什么、难度从哪档起 | beginner | P0 | 官方 Steam 商店页；官方 1.0 公告；Patch #17 难度表 | 1,350 |
| `9kings-kings-guide` | 9 kings best strategy for each king | 9 个国王各自的卡组主题、核心卡、开局三年前怎么打、先玩哪个 | beginner | P0 | 官方 1.0 公告（9 王 9 法令）；Patch #13 Nomads；Patch #15 Time；Patch #19（9 王清单）；Patch #14 Nothing | 1,400 |
| `9kings-best-builds` | 9 kings best build | 当前版本能跑通的 build 原型（叠兵 / 召唤 / 增益放大 / 毒 / 经济 / 陷阱），每个原型要什么卡、怕什么 | tier-list | P0 | 官方 Patch #29 卡牌重做；Patch #30 平衡；Patch #31；1.0 公告（新彩虹卡） | 1,400 |
| `9kings-card-synergies` | 9 kings best combos | 卡与卡的叠法：相邻增益、Tome/Enchantment/Blessing 三层、站位（best layout）、哪些组合被官方点名 | boss-or-mechanic | P0 | 官方 1.0 公告（9 blessings / 9 rainbow cards）；Patch #22 宝箱；Patch #29；Patch #31 Amplifier | 1,350 |
| `9kings-decrees-perks` | 9 kings perks | Royal Decree 三种层级怎么出现、Perk 9 槽怎么解锁与搭配、彩虹/多人 perk 什么时候出 | boss-or-mechanic | P0 | 官方 1.0 公告（140+ decrees / 110+ perks）；Patch #11 元进度重做；Patch #14 彩虹法令；Patch #30 perk 重做 | 1,350 |
| `9kings-multiplayer-guide` | 9 kings multiplayer how does it work | 异步 PvP 不是合作：规则差异、9 段位、赛季重置、casual、解锁条件 | faq | P0 | 官方 Patch #24 多人；Patch #27 赛季/排名；Patch #31 法令池；商店页类别（Online PvP / Cross-Platform） | 1,350 |
| `9kings-secret-bosses` | 9 kings secret boss | Jack of Chaos、Champions of Chaos、多人 year 33 终局、时间连续体、宝箱与 daily mayhem 怎么触发 | boss-or-mechanic | P0 | 官方 Patch #21 无尽；Patch #24（year 33）；Patch #19 Quest（81 关）；1.0 公告（daily mayhem） | 1,350 |
| `9kings-1-0-update-guide` | 9 kings 1.0 update | 1.0 到底加了什么、Early Access 两年改了什么、现在买划不划算、以后还更新吗 | faq | P0 | 官方 1.0 公告；官方商店页（价格/评测/日期）；官方更新列表（Patch #10–#31） | 1,350 |
| `/faq`（模板页） | 9 kings release date / price / multiplayer / ps5 | 购买前的事实问答：价格、发售日、平台、能否联机、有没有 demo/Game Pass、云存档 | faq | P0 | 官方商店页；1.0 公告；Patch #24 | 800+ |
| `/tier-list`（模板页） | 9 kings tier list / 9 kings perks tier list | 「1.0 该先投入什么」的优先级榜（不是数值强度榜），每档写明依据 | tier-list | P0 | 官方 Patch #11；Patch #19；Patch #24；1.0 公告 | 600+ |

## 词 → 页映射（P0 词全覆盖）

| 词表里的词 | 落在哪页 | 说明 |
|---|---|---|
| 9 kings beginner guide / 9 kings game tips / 9 kings tips reddit | beginner | 同一意图，合并到搜索量最大的 beginner guide |
| 9 kings best strategy for each king / 9 kings king of time strategy / 9 kings king of blood strategy / 9 kings king of nature strategy / 9 kings king of nomads strategy / 9 kings king of nothing strategy / 9 kings king of progress strategy / 9 kings king of spells strategy / 9 kings king of stone strategy / 9 kings best king / 9 kings nomad guide / 9 kings nature guide / 9 kings greed guide / 9 kings nomad build / 9kings nomad build | kings-guide | 9 个「King of X strategy」是同一页的 9 个入口，不拆 9 页 |
| 9 kings best build / 9 kings builds / 9 kings build guide / 9 kings broken builds / 9 kings best greed build / 9 kings best nature build / 9 kings best blood build / 9 kings best nomad build / 9 kings best king of spells build / 9 kings best build king of nothing / 9 kings stone build / 9 kings rat build / 9 kings nothing build / 9 kings progress build / 9 kings greed build / 9 kings nature build | best-builds | build 原型页；「best X build」是同一意图的词族，按流派分支回答 |
| 9 kings best combos / 9 kings best synergies / 9 kings best cards / 9 kings best units / 9 kings best troops / 9 kings best layout / 9 kings best setup / 9 kings support buildings / 9 kings cards / 9 kings list of cards / 9 kings tome list / 9 kings enchantments list | card-synergies | 站位（layout）与支援建筑是同一机制问题，不另开页 |
| 9 kings perks / 9 kings perks guide / 9 kings best perks / 9 kings best perk setup / 9 kings perk slots / 9 kings perk levels / 9 kings perks layout / 9 kings perks setup / 9 kings all perks / 9 kings list of perks / 9 kings rainbow perks / 9 kings unlock all perks / 9 kings royal decree tier list / 9 kings rainbow perks / 9 kings nationalist perk unlock | decrees-perks | Decree 与 Perk 是同一层元系统，拆两页会自噬 |
| 9 kings multiplayer / 9 kings multiplayer how does it work / 9 kings multiplayer with friends / 9 kings multiplayer ranks / 9 kings multiplayer strategy / 9 kings multiplayer builds / 9 kings multiplayer perks / 9 kings meta multiplayer / 9 kings multiplayer tier list / 9 kings multiplayer not working | multiplayer-guide | 「not working」按排障段落回答，不单开页 |
| 9 kings secret boss / 9 kings nomad boss / 9 kings demon altar / 9 kings demon altar overwork / 9 kings is demon altar a tower / 9 kings secrets / 9 kings gate / 9 kings ct / 9 kings king of solomon / 9 kings of hell | secret-bosses | 传说/秘密类词集中在终局页，逐条给出「有官方依据 / 无官方依据」 |
| 9 kings update / 9 kings patch / 9 kings patch notes / 9 kings latest patch / 9 kings update history / 9 kings update schedule / 9 kings 1.0 / 9 kings 1.0 release / 9 kings release notes / 9 kings full release | 1-0-update-guide | 补丁号（patch 15 / patch 19 等词）也走这页的补丁时间表 |
| 9 kings release date / 9 kings price / 9 kings game pass / 9 kings demo / 9 kings ps5 / 9 kings xbox / 9 kings switch / 9 kings mobile / 9 kings steam deck / 9 kings steam achievements / 9 kings review | `/faq` | 模板 FAQ 页承接购买前事实问答 |
| 9 kings tier list / 9 kings king tier list / 9 kings faction tier list / 9 kings card tier list / 9 kings troop tier list / 9 kings builds tier list / 9 kings perks tier list / 9 kings meta builds | `/tier-list` | 模板页承接「排行」意图；页内声明排的是「优先级」不是数值强度 |

## P1（30 天内，不属首批）

| 候选页 | 目标词 | 为什么先不做 |
|---|---|---|
| `9kings-achievements` | 9 kings achievement guide / achievement list / trophy guide | 99 个成就需要逐条核实触发条件，官方只公开了 45 个新增的描述文本，其余取不到 |
| `9kings-quest-mode` | 9 kings guide quest / 9 kings perks in quest mode | 81 关的关卡表官方没公开，只能写机制不能写攻略 |
| `9kings-endless-mode` | 9 kings endless / 9 kings steam charts | 与 G 组终局页重叠，等 G 页有 GSC 展示再拆 |
| `9kings-steam-deck` | 9 kings steam deck controls | 词量不足以撑 1,200 词，先并入 FAQ |

## 自检

- P0 词覆盖率：上表已把 `9kings.md` 里所有带页型标注（1–5 类）的词全部指向落地页，覆盖率 100%
- 不建 codes 页：`9 kings steam code` 归 `/faq`（购买段），符合 `--no-codes` 建站口径
- 每页素材 ≥2 源且 ≥1 官方：见 `9kings-sources.md`
