# Casualties: Unknown — 页面矩阵

> 生成日期: 2026-11-01 | 依据 `keyword-results/casualtiesunknown.md`（165 有效词，2026-10-31 采集）
> 站点：`casualtiesunknownwiki` → https://casualtiesunknownwiki.vercel.app
> 版本口径：**Demo 7.0.1**（当前可玩内容）+ **正式版 2026-11-09**（官方公告，未发售）
> 竞对：`scavprototype.wiki.gg`（社区 wiki，563 页）、`casualties-unknown.wiki`（24 页 × 2 语言）、`glintgames.com`（5 篇薄页）
> 差异化：不逐层抄 wiki，只写**可核验的判定与优先级**（每页标来源与版本），并把「当前 5 层 / 正式版 11 层」两口径分开写。

## 一、页型分配（MECE）

| 页型 | 页数 | 说明 |
|------|------|------|
| 新手指南 | 1 | 第一次下降（drop pod → 水壶 → 背包 → 前两层的生存顺序） |
| codes（控制台作弊） | 1 | **本作无促销兑换码**；回答 "codes / cheat codes" 的真实可玩内容 = 控制台命令 |
| 核心机制 | 2 | 医疗与伤势 1 + Moodle/健康面板 1（两者意图不同：治疗手段 vs 状态判读） |
| 世界/Boss | 1 | 11 层结构、每层威胁与精英怪（含 Elder Thornback）、6 种结局 |
| 角色 | 1 | 3 个可玩物种、解锁链、属性与开局差异 |
| 联机 | 1 | 官方单人 + 社区联机 mod 现状（词库里最大的单一词簇，26 词） |
| FAQ | 1 | 发售/价格/平台/Demo/联机/配置等事实问答（静态页 `/faq`） |
| Tier List | 1 | 静态页 `/tier-list`：开局优先级（编辑判断，无虚构数值） |

分类之间不重叠：医疗页只讲**怎么治**，Moodle 页只讲**怎么读**，层级页只讲**去哪、遇到什么**。

## 二、页面清单

| 优先级 | 页面 slug | 页型 | 目标搜索词（来自词库） | 搜索意图 | 素材源（详见 `-sources.md`） | 站内互链 |
|---|---|---|---|---|---|---|
| P0 | `beginner-guide` | 新手 | casualties unknown beginner guide · beginner tips · survival guide · walkthrough · tips reddit | 「第一次下去该做什么、先造什么、前两小时怎么不白给」 | S1 Steam 商店页（官方）+ S8 官方 Demo 公告（官方）+ S10 社区 wiki Getting Started | medical-and-injury-guide / console-commands-and-cheats / layers-and-endings-guide |
| P0 | `console-commands-and-cheats` | codes | casualties unknown codes · cheat codes · commands · wiki commands · game commands · skill command | 「有没有兑换码 / 能不能作弊 / 控制台怎么开」 | S1 商店页（官方，无内购=无兑换码）+ S5 7.0 公告（官方，命令改动）+ S10 社区 wiki Commands | beginner-guide / moodles-and-health-panel-guide / layers-and-endings-guide |
| P0 | `medical-and-injury-guide` | 核心机制 | casualties unknown medical guide · medicine guide · wiki drugs · manual defibrillator · medical | 「流血/感染/心搏骤停/脑损伤分别怎么处理」 | S1 商店页（官方，心血管与肢体模拟）+ S7 v6.0 公告（官方）+ S6 6.1 公告（官方）+ S10 社区 wiki | moodles-and-health-panel-guide / beginner-guide / layers-and-endings-guide |
| P0 | `moodles-and-health-panel-guide` | 核心机制 | casualties unknown moodles · wiki mood · wiki experiment · unchipped · mood | 「状态图标什么意思、心情怎么影响、健康面板怎么看」 | S1 商店页（官方）+ S5 7.0 公告（官方）+ S10 社区 wiki Moodle / Happiness / Health panel / Unchipped | medical-and-injury-guide / characters-and-unlock-guide / beginner-guide |
| P0 | `layers-and-endings-guide` | 世界/Boss | casualties unknown map · layers · road map · boss · final boss · boss name · wiki enemies · game ending | 「有几层、每层有什么、结局有几个」 | S3 发售公告（官方，6–11 层/3 结局）+ S4 九月进度（官方，10 主层+第 11 层+额外结局）+ S1 + S10 Layers / Endings | characters-and-unlock-guide / medical-and-injury-guide / beginner-guide |
| P0 | `characters-and-unlock-guide` | 角色 | casualties unknown characters · playable characters · character species · character creation · character customization · character stats | 「能玩谁、怎么解锁、三者差异」 | S4 九月进度（官方，3 物种 + 解锁链）+ S3 发售公告（官方）+ S10 Experiment / Characters | moodles-and-health-panel-guide / layers-and-endings-guide / tier-list |
| P0 | `multiplayer-and-coop-guide` | 联机 | casualties unknown multiplayer · co op · multiplayer mod · multiplayer mod how to install · demo multiplayer · steam multiplayer | 「能不能联机、mod 怎么装、值不值得」 | S1 商店页（官方，Single-player only）+ S11 GitHub `casualties-together` + Nexus Mods 67（社区） | beginner-guide / console-commands-and-cheats / /faq |
| P0 | `/faq`（静态页） | FAQ | release date · price · demo · full release date · ps5 · steam deck · steam charts · update | 「买之前要确认的事实」 | S1 / S2 / S3 / S4（官方）+ S10 / S11（社区） | 全部 guide |
| P0 | `/tier-list`（静态页） | Tier List | （词库无直接 tier list 词）· best starting · what to prioritize | 「开局先练什么、先解决哪个系统」 | S1 + S5（官方）+ S10 社区 wiki（INT 门槛、装备优先级） | beginner-guide / medical-and-injury-guide / characters-and-unlock-guide |

## 三、边界说明（为什么这么做）

1. **codes 页 = 控制台作弊页，不是兑换码页。** 本作是 $22.99 买断制、无内购、无兑换入口（Steam 商店页，2026-11-01），词库里的 `codes / cheat codes` 实际指向「作弊手段」。页面第一段直接回答「没有兑换码」，主体写控制台命令（后引号开启，社区 wiki 逐条记录），不编造任何码。
2. **tier-list 没有直接搜索词**（165 词里没有 `tier list`）。`/tier-list` 是模板静态页，不新增独立内页；填成「开局优先级」编辑判断，只引用可核验的 INT 门槛与装备效果，不排角色战力。
3. **不建逐层 walkthrough。** 竞对 `scavprototype.wiki.gg` 已用 563 页覆盖逐层/逐物品，正面撞车且无原创价值；差异化放在「判定 + 双口径」。
4. **不建 patch-notes 页。** 官方公告原文可查，版本变化写进各页 `version` 字段与正文引用。
5. **5 层 vs 11 层两口径必须并存。** 正文写「Demo 当前可进 5 层 / 正式版官方称 11 层（10 主层 + 第 11 短层 + 额外结局段）」，不得只写一个数字。

## 四、互链与分类

- 分类层：`/guides`（全部，按 category 标签）、`/tier-list`（开局优先级）、`/faq`
- 每个内页 ≥3 条站内上下文内链，锚文本描述目标页
- `version`：机制页写 `7.0.1`（Demo）；FAQ/角色/联机写 `pre-release`
- 所有页面 `updated: '2026-11-01'`，`related` 用块状数组，`sources` ≥1 条 Official

## 五、落地检查

- P0 行 = 9（7 篇 guide + 2 个静态页），其中 ≥5 行有明确目标词与意图 ✅
- 每页 ≥2 个独立来源且 ≥1 官方 ✅（见 `-sources.md` 逐页对照）
- 词库覆盖：Boss/Characters 19 → 角色页 + 层级页；Guide/Beginner 14 → 新手页；Co-op/Multiplayer 26 → 联机页；Info 59 → `/faq`；Build 4 + Weapons 2 → 医疗页 + `/tier-list`；Codes 2 → 控制台页
- 明确排除：逐层 walkthrough、patch-notes 搬运、mod 列表页（除联机主 mod 外无稳定来源）
