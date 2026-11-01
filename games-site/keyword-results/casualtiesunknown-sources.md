# Casualties: Unknown — 素材源

> 采集日期: 2026-11-01 | 版本口径: **Demo 7.0.1**（当前可玩） + **正式版 2026-11-09**（官方公告，未发售）
> 规则：每页 ≥2 个独立来源且 ≥1 官方；搜索建议与竞对攻略正文不算事实来源。
> 本机网络：`store.steampowered.com` 与 `api.steampowered.com` 用 `dig @1.1.1.1` 取真实 IP + `curl --resolve` 直连（本机 DNS 对 Steam 有污染）；
> 社区 wiki `scavprototype.wiki.gg` 走 MediaWiki `api.php`，带自定义 User-Agent。

## 一、来源清单

| ID | 分级 | 来源 | URL | 抓取日期 | 用于 |
|----|------|------|-----|----------|------|
| S1 | Official | Steam 商店页 / `appdetails`（appid 4576490）：Orsoniks 开发、Oro Interactive 发行、**2026-11-09 发售（`coming_soon=true`）**、Action/Adventure/Simulation、**Single-player + Family Sharing（无联机分类）**、仅 Windows、11 层 / 300 物品 / 3 角色 / INT-STR-RES / 心血管与肢体模拟 / 可调 loot 与 danger | https://store.steampowered.com/app/4576490/ | 2026-11-01 | 全部页 |
| S2 | Official | Steam Demo `appdetails`（appid 4576510）：免费、**2026-04-20 上线**、`Game demo` 分类、商店描述写 **5 layers** | https://store.steampowered.com/app/4576510/ | 2026-11-01 | FAQ、新手、层级 |
| S3 | Official | Steam 公告《Casualties: Unknown Launches November 9th》（2026-10-15）：**11 月 9 日 15:00 CET 发售**；正式版含 **layers 6–11、3 个结局、3 个角色、40 个成就**；**$22.99，首发 15% 折扣**；OST 3 小时 50+ 轨；**Demo 不再更新** | https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1846651706677603 | 2026-11-01（Steam News API 原文） | FAQ、层级、角色 |
| S4 | Official | Steam 公告《September Progress Update》（2026-09-15）：**10 个主层 + 第 11 短层 + 可选额外结局段**；**3 个可玩角色**，用前一个角色通关解锁下一个；当时 30+ 成就；后期层不再「过于残酷」的调整 | https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1843481262704593 | 2026-11-01（API 原文） | 层级、角色、结局 |
| S5 | Official | Steam 公告《7.0 Demo Update — Difficulty Modifiers, Settings, Item Labels, QoL》（2026-06-04）：run settings 预设、完整设置菜单、跳跃/土狼时间、按住 Left Ctrl 显示物品标签、**可制造盖革计数器**、`floodfill` 命令、`starterkit` 命令改进、洞穴蜱每咬毒液 **-75%**、E-PDA 给 **35 INT**、Last stand 把 happiness 设为 ~10 | https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1834602721186794 | 2026-11-01（API 原文） | 新手、命令、医疗、Moodle |
| S6 | Official | Steam 公告《6.1 Demo Patch Notes》（2026-04-23）：**急救课程需到第 2 层、制造课程需到第 3 层**；E-PDA 首次阅读 +50 INT；**纤维性颤动只在 >280bpm 时快速上升且为 4 倍**；胺碘酮加速复律；**高血压危象中风率 5%/s → 2%/s**；蓝图 +30 INT；除颤器不再总能纠正无收缩；阿片类确实引起血管扩张；截肢痛感降低 | https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1830797770233957 | 2026-11-01（API 原文） | 医疗、新手 |
| S7 | Official | Steam 公告《Casualties: Unknown v6.0 Patch Notes》（2026-04-20）：**心血管模拟整体重做**；**2 种除颤器**、4 种新药 + 3 种新药品；auto-pump 重做；新教程含多门课程与 sandbox；**每一档出血都有对应 moodle**；**Unchipped 下也能看见感染**；happiness 在 -50 以下更快回零；低心情自残概率降低 | https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1830163047266090 | 2026-11-01（API 原文） | 医疗、Moodle |
| S8 | Official | Steam 公告《Game Reveal & Demo launch! Welcome to Casualties: Unknown》（2026-04-20）：itch 版自 **2024-12-31** 起 **30 万+ 下载**、Discord **2.4 万人**；**Demo 含 5/11 层**；玩家是「experiment」，被派去取回丢失货物；需管理食物与水、制造工具、尽量下潜 | https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1830163047266080 | 2026-11-01（API 原文） | 新手、FAQ、层级 |
| S9 | Official | Steam 公告《Simplified Chinese has been added to the demo》（2026-08-17）：Demo **正式支持简体中文**，译者署名 | https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1840944183785769 | 2026-11-01（API 原文） | FAQ（语言） |
| S10 | Community | scavprototype.wiki.gg（原 Scav Prototype Wiki，563 篇；页面：Guide:Getting started / Layers / Moodle / Happiness / Health panel / Unchipped mode / Commands / Experiment / Layer modifiers / Endings / Controls） | https://scavprototype.wiki.gg/ | 2026-11-01（`api.php` 原文） | 全部机制页 |
| S11 | Community | GitHub `creaturefeaturelarry/casualties-together`（在线合作 mod）+ Nexus Mods `scavprototype/mods/67`：BepInEx 5.4.23.5、Steam 大厅、语音/文字聊天、CPR 小游戏、死亡后观战并在下一层复活；作者自述**无客户端预测、无网络所有权、无确定性 RNG、无反作弊**，定位「简单合作体验」 | https://github.com/creaturefeaturelarry/casualties-together · https://www.nexusmods.com/scavprototype/mods/67 | 2026-11-01 | 联机页、FAQ |
| S12 | Independent | GamingOnLinux《Unforgiving cave-exploration survival simulator Casualties: Unknown arrives November 9》（2026-10-20）：确认 11 月 9 日发售与「模拟肢体与心血管系统」的定位 | https://www.gamingonlinux.com/2026/10/unforgiving-cave-exploration-survival-simulator-casualties-unknown-arrives-november-9/ | 2026-11-01（Steam 新闻流跳转） | FAQ、新手 |
| S13 | Independent | GamingOnLinux《Casualties: Unknown demo showcases its intense exploration and injury system》（2026-05-22）：Demo 的探索与伤势系统报道 | https://www.gamingonlinux.com/2026/05/casualties-unknown-demo-showcases-its-intense-exploration-and-injury-system/ | 2026-11-01（Steam 新闻流跳转） | 新手、医疗 |

> **官方** = Steam 商店页 / Demo 商店页 / 开发者 Orsoniks 在 Steam 发布的公告。
> **社区** = wiki.gg 社区 wiki（站点自述 563 篇，部分页面标注 outdated）与 mod 仓库；社区数据一律在站内标 `Community`。
> **独立媒体** = GamingOnLinux（仅用于交叉确认发售日与系统定位，不引用其未在官方出现的数值）。

## 二、逐页来源对照

| 页面 | 官方来源 | 独立/社区来源 | 结论强度 |
|------|----------|----------------|----------|
| `beginner-guide` | S1, S8, S5, S6 | S10 Getting started, S13 | 强：开局流程与制造门槛有官方 + 社区双证 |
| `console-commands-and-cheats` | S1（无内购/无兑换码）, S5, S6 | S10 Commands | 中：命令逐条来自社区 wiki；正式版是否保留标 `[Unconfirmed]` |
| `medical-and-injury-guide` | S1（心血管/肢体模拟）, S6, S7 | S10 Getting started, S10 Moodle | 强：机制与数值改动有官方公告原文 |
| `moodles-and-health-panel-guide` | S1, S5, S7 | S10 Moodle / Happiness / Health panel / Unchipped | 强：阈值与触发条件有社区逐条记录 + 官方改动交叉 |
| `layers-and-endings-guide` | S1, S3, S4, S8 | S10 Layers / Endings / Layer modifiers | 中：5 层内容社区可证；6–11 层正式版细节官方只给结构，标 `[Unconfirmed]` |
| `characters-and-unlock-guide` | S1, S3, S4 | S10 Experiment / Characters | 中：3 物种与解锁链官方可证；Milky/Dune 数值未公开 |
| `multiplayer-and-coop-guide` | S1（Single-player only） | S11（社区 mod）, S10 | 强：官方单人明确；mod 存在有仓库与 Nexus 双证 |
| `/faq` | S1, S2, S3, S4, S9 | S10, S11 | 强：发售/价格/平台/Demo 全官方 |
| `/tier-list` | S1, S5 | S10 Getting started（INT 门槛） | 中：优先级为编辑判断，门槛有来源 |

## 三、写作红线（本作特有）

- **不编造兑换码。** 本作买断制、无内购、无兑换入口；`codes` 类词一律回答「没有兑换码」，只写控制台命令，并标「正式版是否保留 `[Unconfirmed]`」。
- **数值必须带来源或标 `[Unconfirmed]`。** 已知可引用的数字：Demo 5 层 / 正式版 11 层（10 主 + 第 11 短层）；每层 307.2m；1 格 = 0.30m；重力 16.5 m/s；Elder Thornback 一阶段 ≥3750 血；洞穴蜱毒液 -75%（7.0）；纤维性颤动 >280bpm 时 4 倍上升（6.1）；中风率 2%/s（6.1）；$22.99 / 15% 首发折扣。其余（Boss 血量、物品伤害、通关时长、销量）不写。
- **两口径并存。** 任何提到层数的地方写「Demo 5 层 / 正式版 11 层」，不得只写一个。
- **社区 wiki 的内容不当原创。** 每条机制都注明来源层级；wiki 标注 outdated 的页面，其结论必须与官方公告交叉后才写成事实。
- **联机只写官方单人与社区 mod 两条线。** 不把 mod 写成官方功能，不承诺 mod 在正式版的兼容性（mod 针对 Demo/itch 版本，正式版 `[Unconfirmed]`）。
- **中文支持只写 Demo。** 官方公告确认 Demo 支持简体中文；正式版语言表 `[Unconfirmed]`。
