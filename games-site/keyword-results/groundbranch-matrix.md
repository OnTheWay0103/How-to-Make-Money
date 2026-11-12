# GROUND BRANCH — 页面矩阵（首批 8 页）

> 生成日期: 2026-11-12 | 词源: `keyword-results/groundbranch.md`（2026-11-12 采集，独立词 141 / 攻略型词 33）
> 三道闸: 闸 1 过（141 ≥ 20、33 ≥ 15）｜闸 2 过（探测 P=0，SERP P=0，见下）｜闸 3 待建站方按本矩阵验证
> appid 16900 ｜ 2026-07-16 退出 EA 转 1.0（`IStoreBrowseService.release_from_early_access_date` 实测）｜评测 15,331 ｜ Windows 单平台

## 闸 2 证据（`P = max(探测, SERP)`）

| 来源 | 网址 | 判定 |
|---|---|---|
| 域名探测 | `groundbranch.wiki` / `groundbranchwiki.com` / `groundbranch.wiki.gg` | 三个域均 NXDOMAIN → 0 |
| SERP `GROUND BRANCH wiki` | `wiki.groundbranch.com` | **官方**改装文档站（Lua API / Mission Editor），**不计竞争**，按一手素材用；`/sitemap.xml` 404 |
| 同上 | `unofficialgroundbranchwiki.com` | 停靠页（sitemap 只有 1 条 `/lander`），**不是站**，不计 |
| 同上 | `en.namu.wiki` | 综合站，不计（沿用例行口径） |
| 同上 | `xgamingserver.com/blog/category/ground-branch/` | 多游戏博客的专题分类，**不计**（同 gamerant / dexerto 口径），但内容可作为「竞对存在」的旁证 |

→ `P = max(0, 0) = 0`，**无专属攻略站竞争**。

## 首批 8 页

| # | slug | 承接词（原词） | 意图 | 词量 | 页型 | 素材源 | 优先级 |
|--:|---|---|---|--:|---|---|---|
| 1 | `groundbranch-beginner-guide` | ground branch beginner / beginners guide / tips / tips and tricks / tips reddit / walkthrough / training / controls / commands | 刚 1.0 入坑：先练什么、控制键、别踩的坑 | 9 | 新手 | S1 商店页 + S2 V1.0 公告 + S3 官方改装站 | P0 |
| 2 | `groundbranch-mods` | ground branch mods / modding guide / modding wiki / steam workshop / mods reddit / character mods | 装 mod、创意工坊、服务器端 mod | 6 | 核心机制 | S3 官方改装站（Mission Editor / Lua API）+ S2 公告 | P0 |
| 3 | `groundbranch-multiplayer-coop` | does ground branch have multiplayer / how to play multiplayer / 2 player co op / campaign co op / co op pve / multiplayer pve / multiplayer pvp / number of players / player count | 联机怎么开、人数上限、PvE/PvP 区别 | 9 | 新手/FAQ | S1 商店页（Single-player? 多人标签）+ S2 公告 + S4 玩家数 | P0 |
| 4 | `groundbranch-game-modes` | ground branch game modes / multiplayer modes / bomb defuse / operations missions / campaign / single player | 模式清单与各自的玩法 | 6 | 核心机制 | S2 V1.0 公告（模式改动）+ S1 | P1 |
| 5 | `groundbranch-updates` | 1.0 update / update 1035 / update 1036 / latest update / next update / update log / update today / v1035 release date / v1036 release date / operations update / new update | 版本追踪（1.1.0 / Chapter 1 已公布） | 11 | 核心机制 | S2/S5 官方 Intel Report #032–#034 + Build Update #065–#068 | P1 |
| 6 | `groundbranch-characters` | character / character customization / female characters / operators / skins / task force | 角色自定义与外观 | 6 | 角色·物品 | S1 商店页描述 + S2 公告 | P2 |
| 7 | `groundbranch-weapons` | best gun setup / best setup / wiki weapons / bomb | 配枪与配件优先级 | 4 | 角色·物品 | S2 公告 + S3 官方改装站（武器数据以游戏内为准） | P2 |
| 8 | `groundbranch-release-faq` | 1.0 release date / full release date / early access release date / initial release date / ps5 / xbox / console release date / price / steam deck / requirements | 发售、平台、价格、配置（否定式回答集中在主机） | 10+ | FAQ | S1 商店页 + S2 V1.0 公告 | P0 |

**合计承接词 61 条**（占独立词 43%），其余为 reddit/价格/账号类长尾，进 FAQ 或直接不做。

## 页型覆盖（闸 3 自检）

| 页型类型 | 覆盖页 |
|---|---|
| 新手 | 1、3 |
| 核心机制 | 2、4、5 |
| 角色·敌人·物品 | 6、7 |
| 成长 | ❌ 无词（游戏无技能树/等级系统），MUST NOT 硬造 |
| FAQ | 8 |

→ 5 类里覆盖 4 类（≥3 类门槛达标），**成长页不做**。

## MECE 自检

- 「联机怎么开」（3）与「有哪些模式」（4）分开：前者是操作问题，后者是内容清单，词表里 `how to play multiplayer` 与 `game modes` 无重叠。
- 「版本追踪」（5）与「发售 FAQ」（8）分开：`update 1036` 是持续维护页，`1.0 release date` 是一次性答案页，合并会互相稀释。
- 「mods」（2）与「联机 mod」（3）有交集：联机页只写「装 mod 后怎么开服」，细节指向 2，两页互链。
- 不做 `maps` 页：词表里没有任何 maps 相关建议词（xgamingserver 有地图文但那是竞对选题，不是需求证据）。

## 素材红线（本作特有）

- MUST 只用官方源：Steam 商店页、Steam 官方公告（Intel Report #032–#034、Build Update #065–#068、V1.0 公告 2026-07-16）、官方改装站 `wiki.groundbranch.com`。
- MUST NOT 写具体武器伤害/后坐力数值、地图点位坐标、AI 反应时间——官方未公布，游戏内数据会随版本变。
- 主机（PS5 / Xbox）词是**猜测型需求**，答案只能是「官方未公布主机版」，MUST NOT 编发售窗口。
- `ground branch cia` / `what is the ground branch` 指 CIA 准军事部门，**不是游戏**，这两类词 MUST NOT 进正文锚点。

## 素材源清单（S 编号）

| 编号 | 源 | URL | 抓取日 |
|---|---|---|---|
| S1 | Steam 商店页 | https://store.steampowered.com/app/16900/ | 2026-11-12 |
| S2 | V1.0 公告 | Steam 公告 2026-07-16「GROUND BRANCH V1.0 Now Available!」 | 2026-11-12 |
| S3 | 官方改装站 | https://wiki.groundbranch.com/ | 2026-11-12 |
| S4 | 玩家数 | https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=16900 | 2026-11-12 |
| S5 | Intel Report #034（V1.1.0 / Chapter 1） | Steam 公告 2026-10-29 | 2026-11-12 |

> 建站前 MUST 用 `node scripts/harvest-keywords.mjs --game "GROUND BRANCH" --slug groundbranch --genre "tactical shooter" --write` 复采一次，确认词表没有隔日大幅漂移。
