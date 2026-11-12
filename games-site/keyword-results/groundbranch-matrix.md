# GROUND BRANCH — 页面矩阵（首批 8 页）

> 生成日期: 2026-11-12（**第二版**，第一版只有 141 词、且把 maps / weapons / settings 三大聚类整块漏掉，作废）
> 词源: `keyword-results/groundbranch.md`（2026-11-12 复采，`--genre shooter --expand 14`）—— 独立词 **297**、攻略型词 **138**、噪声率 4.7%、锚定率 95.3%
> 三道闸: 闸 1 过（297 ≥ 20、138 ≥ 15）｜闸 2 过（`P = 0`）｜闸 3 本矩阵自检
> appid 16900 ｜ 2026-07-16 退出 EA 转 1.0 ｜ 评测 15,331 ｜ Windows 单平台

## 第一版为什么作废（留作规则证据）

第一版矩阵只写了 8 页、承接词 61 条，其中 `mods` 6 条、`weapons` 4 条，**没有 maps、没有 settings**。
用户拿浏览器实搜 `ground branch mods` / `ground branch weapons` 一比对，长尾全对不上：真实的 `nexus mods` / `map mods` / `workshop mods not working` / `weapon stats` / `attachments` 一条都不在表里。

根因不是 Suggest 有问题（同一参数重查，返回一致），是采集侧三处缺口，已修：

| 缺口 | 现象 | 修法 |
|---|---|---|
| 种子只有固定 16 条射线 | default 品类没有 `mods` / `weapons` / `maps` / `settings`，这四类整块不可见 | 新增 `--genre shooter` 预设；新增二阶扩展（种子从已采词里自己长出来） |
| 分类器认不出新聚类 | mods / maps / settings / modes 全落进 `Other`，而 `Other` 按「非攻略型」计 | 新增 4 个分类并同步 `order` 白名单（漏加 = 词被静默丢弃） |
| 报告只信固定分类表 | 分类不在 `order` 里就只进 `valid` 计数、不进正文 | 已加注释告警 |

复采前后：有效词 143 → 303，攻略型 33 → 138，噪声率 14.9% → 4.7%。

## 闸 2 证据（`P = max(探测, SERP)`）

| 来源 | 网址 | 判定 |
|---|---|---|
| 域名探测 | `groundbranch.wiki` / `groundbranchwiki.com` / `groundbranch.wiki.gg` | 均 NXDOMAIN → 0 |
| SERP `GROUND BRANCH wiki` | `wiki.groundbranch.com` | **官方**改装文档站，不计竞争，按一手素材用 |
| 同上 | `unofficialgroundbranchwiki.com` | 停靠页（sitemap 只有 `/lander`），不是站，不计 |
| 同上 | `en.namu.wiki` / `xgamingserver.com` / `4netplayers.com` | 综合站 / 多游戏博客 / 开服商说明页，按口径不计 |

→ `P = 0`，无专属攻略站竞争。

## 首批 8 页（按词量排序）

| # | slug | 聚类 | 承接词（原词，节选） | 词量 | 页型 | 素材源 | 优先级 |
|--:|---|---|---|--:|---|---|---|
| 1 | `groundbranch-mods` | Mods 22 | mods / mods nexus / steam workshop / mods folder / mods not working / mods not loading / mods not showing up / mods invisible / mods in operations / mods 1035 / modding guide / mod menu / best mods | 22 | 核心机制 | S3 官方改装站（Mission Editor / Lua API）+ S2 公告 | P0 |
| 2 | `groundbranch-game-modes` | Modes/Missions 23 | game modes / modes / pve modes / pvp modes / operations / operations missions / operation onyx flame / operation gilded arrow / campaign / single player campaign / add bots / operations difficulty / operations walkthrough | 23 | 核心机制 | S2 V1.0 公告 + S5 Intel Report #034 | P0 |
| 3 | `groundbranch-settings-controls` | Settings/Controls 22 | best settings / graphics settings / video settings / optimized settings / ai settings / custom ai settings / difficulty settings / controller settings / controller layout / keyboard controls / pc controls / steam deck settings / best fov | 22 | 核心机制 | S1 商店页 + S2 公告（官方设置项） | P0 |
| 4 | `groundbranch-multiplayer-coop` | Co-op 17 | does ground branch have multiplayer / how to play multiplayer / 2 player co op / campaign co op / co op pve / multiplayer pve / multiplayer pvp / multiplayer mods / mods not working in multiplayer / solo | 17 | 新手/FAQ | S1 商店页 + S2 公告 | P0 |
| 5 | `groundbranch-weapons` | Weapons/Gear 15 + Best 10 | weapons / weapons list / gun list / weapon attachments / weapon customization / gun customization / best weapon / best assault rifle / best sniper / best pistol / best loadout / gun sounds | 15 | 角色·物品 | S1 + S2 + S3（**伤害/数值官方未公布，MUST 只写定性**） | P1 |
| 6 | `groundbranch-maps` | Maps 10 | maps / maps list / all maps / cqb maps / custom maps / new maps / map size / map editor / maps download / best sniping map | 10 | 核心机制 | S2 公告（V1.0 地图清单）+ S5 | P1 |
| 7 | `groundbranch-beginner-guide` | Guide/Beginner 7 + How-to | beginners guide / guide / tips and tricks / tips reddit / walkthrough / parents guide | 7 | 新手 | S1 + S2 | P1 |
| 8 | `groundbranch-release-faq` | Info 91 中的发售簇 | release date / release time / 1.0 release / v1036 release date / console release date / ps5 / xbox / price / requirements / steam deck | 10+ | FAQ | S1 + S2 | P0 |

**合计承接词 ≈ 118 条 / 297 独立词（40%）**，其余是红迪评价、CIA 语义、账号/价格长尾，进 FAQ 或不做。

## 页型覆盖（闸 3 自检）

| 页型类型 | 覆盖页 |
|---|---|
| 新手 | 4、7 |
| 核心机制 | 1、2、3、6 |
| 角色·敌人·物品 | 5 |
| 成长 | ❌ 无词（无等级/技能系统），MUST NOT 硬造 |
| FAQ | 4、8 |

→ 5 类覆盖 4 类（≥3 达标），**成长页不做**。

## MECE 自检

- 「mods」（1）与「联机里的 mod」（4）分开：1 是安装/排错，4 只回答「装 mod 能不能联机」，互链不重复。
- 「设置」（3）与「模式」（2）分开：`ai settings` 属配置页，`pve modes` 属模式页。
- 「地图」（6）与「模式」（2）分开：地图是内容清单，模式是规则说明。
- 不做 `tier list` 页：本作无 tier 系统，`best weapons` 已在 5 号页内。
- 不做 `codes` 页：词表里唯一的 `cheat codes` 是控制台命令，归 3 号页。

## 素材红线（本作特有）

- MUST 只用官方源：Steam 商店页、Steam 官方公告（V1.0 2026-07-16、Build Update #065–#068、Intel Report #032–#034）、官方改装站 `wiki.groundbranch.com`。
- `weapon stats` / `weapon damage` / `best gun` 是高频词，但**官方不公布数值** → 只能写「配件槽位/枪族分类/官方公告提到的改动」，MUST NOT 编伤害、后坐力、TTK。
- `mods not working` 这类排错词只写官方改装站写明的流程与已知限制，**MUST NOT 编造第三方 mod 名**。
- 主机词（`ps5` / `xbox` / `console release`）答案只能是「官方未公布主机版」。
- `cia ground branch ...`（CIA 准军事部门）与 `ground branch cia salary/patch/logo` 共 15+ 条，**不是游戏**，MUST NOT 进正文锚点。

## 素材源清单（S 编号）

| 编号 | 源 | URL | 抓取日 |
|---|---|---|---|
| S1 | Steam 商店页 | https://store.steampowered.com/app/16900/ | 2026-11-12 |
| S2 | V1.0 公告（2026-07-16） | Steam 公告「GROUND BRANCH V1.0 Now Available!」 | 2026-11-12 |
| S3 | 官方改装站 | https://wiki.groundbranch.com/ | 2026-11-12 |
| S4 | 玩家数 | https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=16900 | 2026-11-12 |
| S5 | Intel Report #034（V1.1.0 / Chapter 1） | Steam 公告 2026-10-29 | 2026-11-12 |
