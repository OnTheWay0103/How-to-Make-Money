# Saloon Simulator — 页面矩阵

> 建站决策：2026-11-09（用户授权提前采词，补 2026-11-07/08 三轮定时轮中断的缺口）
> 词库输入：`keyword-results/saloonsimulator.md`（2026-11-09 采集：原始 167 / 去重 103 / 有效 59 / 噪声率 42.7% / 锚定率 57.3%）
> 游戏：Saloon Simulator（Steam appid 1876930，1.0 于 2026-11-06 发售）
> 口径：一个搜索意图 = 一个内页；页型是候选池，没对应搜索词不建。

## 分组（MECE）

| 组 | 覆盖词 | 说明 |
|---|---|---|
| 上手指南（Beginner） | `guide` / `tips and tricks` / `walkthrough` / `how to close bar` | 每日循环、首日做什么、先花哪笔钱 |
| 金钱（Money） | `how to make money` / `money` / `hide the money` / `take money out of safe` | 收入渠道、定价杠杆、固定支出 |
| 雇工（Staff） | `how to hire employees` / `how to hire staff` / `employees` | 四个岗位、招人、培训、付薪 |
| 房间（Rooms） | `how to unlock more rooms` / `rooms` / `rent` | 客房收入、解锁门槛、翻新 |
| 声望（Reputation） | `reputation`（Suggest 未直出，由官方系统与 `next update` 邻接需求支撑） | 声望怎么涨、为什么卡章 |
| 酒水（Bar） | `how to get ice` / `how to make ice` / `drinks` | 调酒、冰块、菜单与顾客情绪 |
| 章节推进（Progression） | `prologue walkthrough` / `walkthrough` / `how to close` | 章节结构、卡关点、每日结算 |
| 更新史（Updates） | `next update` / `roadmap` / `update` | 全部补丁、1.0 改动、未落地系统 |
| 平台/FAQ（静态页） | `ps5` / `ps4` / `xbox` / `steam` / `steam deck` / `demo` / `price` / `release date` / `multiplayer` | 由 `/faq` 静态页承载 |

> Codes 组：游戏无兑换码（买断制），建站用 `--no-codes`，**不建 codes 页**。
> 模改组（`mods` / `nexus mods` / `cheat engine`）：官方未支持 mod，本轮不建，留 P2。

## 页面清单

| 页面名（slug） | 目标搜索词 | 搜索意图 | 页型 | 优先级 | 素材源（≥2，≥1 官方） | 目标词数 |
|---|---|---|---|---|---|---|
| Beginner Guide（`beginner-guide`） | saloon simulator beginner guide / tips and tricks / guide | 第一天做什么、先花哪笔钱 | 2 Beginner | P0 | S1 S2 S10 S12 S15 | 1,400 |
| Money Guide（`money-guide`） | saloon simulator how to make money / money / take money out of safe | 钱从哪来、按什么顺序投 | 4 核心机制 | P0 | S1 S4 S5 S7 S10 S15 | 1,450 |
| Staff Guide（`employees-guide`） | how to hire employees / how to hire staff / employees | 四个岗位、招人、培训、付薪 | 4 核心机制 | P0 | S1 S6 S10 S11 S12 S15 | 1,450 |
| Rooms Guide（`rooms-guide`） | how to unlock more rooms / rooms | 客房收入与解锁门槛 | 4 核心机制 | P0 | S1 S6 S7 S10 S15 | 1,350 |
| Reputation Guide（`reputation-guide`） | saloon simulator reputation / how to progress | 声望怎么涨、卡章怎么办 | 4 核心机制 | P0 | S1 S2 S4 S6 S10 | 1,350 |
| Bar & Drinks（`bar-and-drinks`） | how to get ice / how to make ice / drinks | 调酒、冰块、菜单、情绪 | 4 核心机制 | P1 | S1 S12 S15 | 1,300 |
| Chapter Progression（`chapter-progression`） | prologue walkthrough / walkthrough | 章节结构、卡关、每日结算 | 4 核心机制 | P0 | S1 S2 S3 S6 | 1,350 |
| Update History（`update-history`） | next update / roadmap / update | 全部补丁与未落地系统 | 5 FAQ | P0 | Steam 官方公告 S2–S13 | 1,300 |
| FAQ（静态页 `/faq`） | ps5 / ps4 / xbox / steam deck / demo / price / release date / multiplayer | 平台、价格、发售日、demo | 5 FAQ | P0 | S1 S14 | — |

**首批合计**：8 篇内页 + 1 个静态 FAQ，攻略正文目标 11,000 词以上（口径 ≥8,000），单篇 ≥1,300 词（口径 ≥1,200）。

## 未来扩展（P1/P2，本轮不建）

| 页面名（slug） | 目标搜索词 | 触发条件 |
|---|---|---|
| `moonshine-guide` | saloon simulator moonshine | 官方补丁说明写清设备与步骤后再建；现在只在 `update-history` 记「已宣布、细节未公布」 |
| `pickpocket-guide` | saloon simulator how to pickpocket | Chapter 3 已加偷窃机制，但官方公告没写操作细节；等社区实测或官方说明 |
| `achievements-guide` | saloon simulator achievement guide | Steam 成就接口需要 API key（2026-11-09 返回 400），拿不到 39 个成就名称前不建 |
| `mods-guide` | saloon simulator mods / nexus mods | 官方声明支持 mod 后再建 |
