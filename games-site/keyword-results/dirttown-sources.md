# Dirt Town — 素材来源（每页 ≥2 源且 ≥1 官方）

> 原则见 `docs/STRATEGY-内容生产.md` 第三节：官方 = Steam 商店页 / 官方公告 / 开发商·发行商官网 / 官方视频；
> 社区/媒体可作补充，但 MUST 标层级；取不到就写「不可判定」，不补写。
> 本文件按 2026-12-06 建站轮记录。

## 抓取环境备忘（复现用）

- `store.steampowered.com` 与 `api.steampowered.com` 本机本轮**连续超时**（curl exit 28，0 B）；WebFetch 对 appdetails 也返回「No data for 30s」。
  官方字段由商店页的搜索索引摘要 + 多个独立来源交叉确认，未凭记忆补写。
- `steamcommunity.com/app/5275590/allnews/` 经 WebFetch **可达但 feed 为空**（无公告条目）→ 本轮**不能**引用任何官方公告/补丁说明，相关项写「不可判定」。
- `dirttowngame.wiki` 可读（sitemap 134 URL），本页大部分机器/价格/键位/任务坐标取自该站。
- `destructoid.com` 直连 **403**；其 grade stick 键位只经搜索摘要读到，按「单一搜索摘要」处理，未当独立来源。
- `grindnstrat.com`、`ninewiki.com` 可读。

## 来源清单

| ID | 来源 | 层级 | URL | 日期 | 关键内容 |
|---|---|---|---|---|---|
| O1 | Steam 商店页 — Dirt Town (app 5275590) | Official | `https://store.steampowered.com/app/5275590/Dirt_Town/` | 2026-12-06（搜索索引/摘要；直连超时） | 开发商/发行商 Skyturns；EA 上线 2026-12-04；$24.99（首发 -20% → $19.99）；Windows + macOS；Single-player / Multi-player / Co-op / Online Co-op；Steam Cloud、Family Sharing；25 种语言 |
| O2 | Steam 公告 feed（Dirt Town） | Official | `https://steamcommunity.com/app/5275590/allnews/` | 2026-12-06 抓取 | feed 返回空，**无可引用公告**；补丁/路线图类断言一律 `不可判定` |
| C1 | Dirt Town Wiki（社区专属站，134 URL） | Community | `https://dirttowngame.wiki/` | 2026-12-06 | 机器 12 台、规格与商店价；材料价 10–600/t；固定合约 14,750 / 21,600；crew 倍率 1.0–2.0；demo 坐标与奖励；完整键位；EA/co-op 设置；autosave 5 分钟 |
| C1a | ↳ 键位 | Community | `https://dirttowngame.wiki/guides/controls-and-keybinds/` | 2026-12-06 | 键盘/手柄/双摇杆完整键位；F 交互、C 视角、G grade grid、J auto-level（在 grade 指南） |
| C1b | ↳ 完整指南 | Community | `https://dirttowngame.wiki/guides/complete-dirt-town-guide/` | 2026-12-06 | 12 台机器规格、13 个配件、商店价、材料价、Flower Hill payouts |
| C1c | ↳ 赚钱 | Community | `https://dirttowngame.wiki/guides/how-to-make-money-early-access/` | 2026-12-06 | 两个固定合约、卖料价、crew 倍率、复活费 100、购买优先级 |
| C1d | ↳ EA 与 co-op | Community | `https://dirttowngame.wiki/guides/early-access-release-and-coop/` | 2026-12-06 | $24.99→$19.99 至 12-18；4 人在线；Steam Cloud/Family Sharing；25 语言；world pay crew 1.0/1.5/1.75/2.0 |
| C1e | ↳ Demo 攻略 | Community | `https://dirttowngame.wiki/guides/demo-walkthrough/` | 2026-12-06 | 沙 40t→9×9 bay (x=78.2143,z=152.701)；卡车 (x=6.1,z=-93.8)；跳河；巨石 (x=21.273,z=16.897, 35.5m×22m)；锁住的挖掘机；Forward Station (x=67,z=148.5) |
| C2 | GrindNStrat — Grade Sticks & Ramps | Community | `https://grindnstrat.com/dirt-town-grade-sticks-ramp/` | 2026-12-06 | `2` 装备、`TAB` 换类型、`F` 设置、滚轮调高度、`J` auto-level、`G` grade grid；PAD 模式；两棍做坡；Dozer auto-level |
| C3 | NineWiki — Dirt Town Complete Guide | Community | `https://ninewiki.com/guide/dirt-town-complete-guide/` | 2026-12-06 | 新手流程、双摇杆推荐、18 成就、两张地图、4 人 co-op 分工、地形同步、地图编辑器 |
| C4 | Destructoid — Grade Sticks | Community | `https://www.destructoid.com/how-to-use-grade-sticks-in-dirt-town/` | 2026-12-06（仅搜索摘要，直连 403） | F/TAB/滚轮/J/G 键位与 C2 一致；因 403 只作旁证，不单独支撑事实 |
| C5 | AUTOMATON（日） | Community | `https://automaton-media.com/articles/newsjp/20261205-482990/` | 2026-12-06 | 4 人 co-op；demo 反响好；后续「雪」地图路线图 |
| C6 | gry-online（波） | Community | `https://www.gry-online.pl/gry/dirt-town/ze75aa` | 2026-12-06 | 物理地形、可自由塑形与修路；对标 RoadCraft |
| C7 | IndieDB — Dirt Town | Community | `https://www.indiedb.com/games/dirt-town` | 2026-12-06 | 特性列表、18 成就、部分 3D 资源使用 AI 生成（开发商披露） |
| E1 | 编辑整理 | Editorial | 本站各页 | 2026-12-06 | 顺序建议、优先级、误区表为上述来源的整理，不是开发者声明 |

## 每页来源覆盖

| 页面 | 官方 | 社区/媒体 | 结论 |
|---|---|---|---|
| beginner-guide | O1 | C1b, C3, C5 | ✅ ≥2 源 + ≥1 官方 |
| controls-guide | O1 | C1a, C3, C2 | ✅ |
| grade-sticks-guide | O1 | C2, C3, C1b, C4（旁证） | ✅ |
| machines-guide | O1 | C1b, C1, C3 | ✅ |
| money-guide | O1 | C1c, C1b, C3 | ✅ |
| demo-walkthrough-guide | O1 | C1e, C3 | ✅ |
| multiplayer-guide | O1 | C1d, C3, C5 | ✅ |
| faq | O1 | C1d, C1b, C3, C7 | ✅ |

## 事实分级

- `[Official]`：Skyturns、2026-12-04 EA、$24.99/‑20%、Win/macOS、4 人 co-op、Steam Cloud/Family Sharing、25 语言（O1）。
- `[Community]`：机器/价格/材料价/合约金额/键位/demo 坐标/crew 倍率/成就数（C1–C3、C5–C7）。
- `[Unconfirmed]`：跨平台（Steam/Mac 是否互通）、专用服务器、mod 支持、后续补丁内容、手机版——官方无记录。
- **未编造**：不把 C1 的机器数据写成官方；不虚构补丁号、DLC、主机版或移动版。
