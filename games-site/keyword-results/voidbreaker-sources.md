# VOID/BREAKER — 素材源清单

> 抓取日期：2026-11-06（除注明外） | 站点：`voidbreakerwiki/` | 游戏：VOID/BREAKER（Steam appid 2615540）
> 分级：**O = Official**（Steam 商店页 / Steam 官方公告 / 官方 API / 主机商店页 / 开发商官网），**C = Community**，**E = Editorial**。
> 每条含 URL + 抓取日期 + 一句话说明它支持什么事实。规则见 `docs/STRATEGY-内容生产.md` 第三节。

## 平台事实（**与任务简报冲突，已按官方源改写**）

开工前简报写「没有主机版公告，只有 PC (Steam)」。**该结论与官方源不符，本站按官方源写**：

| 官方源 | 实测内容 |
|---|---|
| O13 PlayStation Store（concept 10013733） | `Platform: PS5`、`Release: 11/4/2026`、$29.99、PS5 Pro Enhanced、PS Plus Premium 2 小时 Game Trial |
| O14 Xbox Store | `Play with Xbox Series X\|S / PC / Xbox Cloud Gaming / Handheld`、`Release date 11/4/2026`、Game Pass Premium / PC Game Pass / Ultimate、Xbox Play Anywhere |
| O15 开发商官网 | Buy now 同时链到 Steam / PlayStation Store / Xbox / Epic Games Store |
| O3 1.0 公告 | 补丁列表含「PS5 adaptive trigger support」 |

Steam 页面本身只列 Windows（O1），这是**该商店的版本**，不等于全平台只有 PC。FAQ 里 ps5 / xbox / game pass 三类词一律按上表回答。

---

## O1 — Steam appdetails API（appid 2615540）

- URL：https://store.steampowered.com/api/appdetails?appids=2615540&l=english&cc=us
- 抓取日期：2026-11-06
- 支持事实：名称 `VOID/BREAKER`；开发商 `Stubby Games`、发行 `Playstack`；发售日 `Nov 4, 2026`；`platforms: windows only`；分类 `Single-player / Steam Achievements / Full controller support / Steam Cloud / Family Sharing`；**Steam 成就共 80 个**（highlighted 10 个含 `Root Access`、`GLASS/BREAKER`、`Five-Second Rule`、`Iron Iteration`、`Gold Iteration`、`Looper`、`Data Miner` 与 3 个隐藏 `GRAVAXIS:NULL` / `VOIDBUG:NULL` / `BLOCKMAW:NULL`）；评测数 2,665；价格 `initial 2999 / final 1799 / discount 40%`；支持语言 11 种；官网 `https://voidbreakergame.com`。

## O2 — Steam 商店页正文

- URL：https://store.steampowered.com/app/2615540/VOIDBREAKER/
- 抓取日期：2026-11-06
- 支持事实：官方定位原文「Fast paced Bullet hell Roguelite FPS」；四大卖点小节标题原文：`Lightning-Fast Gunplay & Flawless Movement`、`Infinite Weapons. Infinite Possibilities`（gun-modding system）、`Destruction is your Advantage.`（「Environmental destruction isn't just for show - it's a core gameplay mechanic」）、`New Run. New Choices. New Paths`；`A Passion Project by a Solo Developer` 段说明是 Daniel Stubbington（Stubby Games）个人项目，前作为 The Entropy Centre (2022)。

## O3 — Steam 公告：VOID/BREAKER 1.0 NOW AVAILABLE!（2026-11-04）

- URL：https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1848557880480269
- 抓取日期：2026-11-06
- 支持事实：1.0 上线；**demo 已下架**（「the demo has been taken down to make way for the complete experience」）；Supporter's Pack 内容（7 个武器 chassis、原声、艺术集、Gravity Tether 颜色、手雷 FX、Ignit Confetti）；1.0 新内容：LMG（+4 chassis）、终局武器 Revolver / Flamethrower / Entity rifle、**Zone 6 与最终 boss**、博物馆 hub、故事收尾、`runs can now be completed linearly (zones 01-06)`、80 个成就、术语表与 intel 菜单、9 种新增语言；改进项含「Chassis terminal can now be accessed straight away」「Chaos missions now complete by traversing through a barrier」「PS5 adaptive trigger support」；平衡项含「Tweaked BLOCKMAW boss fight so that they have close range defence to avoid cheesing」。

## O4 — Steam 公告：VOID/BREAKER 1.0 Available Nov 4!（2026-10-01）

- URL：https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1845383656382277
- 抓取日期：2026-11-06
- 支持事实：1.0 定档 11 月 4 日；当时 demo 仍在、进度可继承（「Your demo progress transfers to the full game」）；Early Access 玩家免费获得 Supporter's Pack。

## O5 — Steam 公告：ASCENSION 大版本（2026-06-07）

- URL：https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1834602721196787
- 抓取日期：2026-11-06
- 支持事实：Zone 05 与 boss **VOIDWEAVER**；新敌人 **Ironclad / Voidout**，新变体 **Voltaic**（可部署 EMP 禁用部分装备）；新武器 **Sniper Rifle**（+4 chassis，作者称「my favourite weapon so far」）；所有武器拥有各自定制的 fire mode mods；新增 **Fragmented Zones**；新异常 **STORM**；boss 柱子机制改为「boss attacks themselves will release tetherable debris」，debris 可 tether 后砸回 boss；`Body mod` 更名为 `Passive mod`；教程新增「dash through a wall of projectiles, showing i-frame capability of the dash」；BLOCKMAW 激光攻击可读性提升。

## O6 — Steam 公告：HARD RESET 大版本（2026-02-17）

- URL：https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1824644522848327
- 抓取日期：2026-11-06
- 支持事实：Zone 4；**wallrunning**（社区点名的 Community Voice 功能，Zone 4 起可用）；新武器 **SMG**（「Fast, aggressive, and perfect for movement-heavy builds」）；新敌人 Dominion / Helix / Sentry / Mutt / Trixiom；新变体 **SHIELDED**（必须先近战破盾才能造成伤害）；6 个新 module 的官方效果（Jump Stack、Armour Plate、Skirmisher、Skirmisher Plus、TheFloorIsLava、Hard Throw）；2 个新异常 Overclocked / Fortified；经济改动（商店可用 Voidium 重摇、高难度给更多 Voidium、**解密 hack 自动解锁第一层**、移除 Voidmax 与 Schematic Hyperdrive hack）；「Boss 01 adjustments: Reduced Gravaxis movement」；同元素免疫改为减伤 50%。

## O7 — Steam 公告：RECALIBRATION 更新（2026-04-09）

- URL：https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1829528821307253
- 抓取日期：2026-11-06
- 支持事实：19 个新 module 的官方效果清单（Zeus Strike / BUNNYHOP.XES / Ice Breaker / Cold Snap / Sharp Debris / Nade Rage / Mine Fabricator / Throwing Knife / Critical Overdrive / Catalyst Adapter / Pump Shot / Melee Reclaim / Drop Matrix / KNEE/BREAKER / Focused Strike / Digistruct Bolt / Serrated Edge / High Caliber / Critical Wounds）；**近战伤害改为随敌人血量缩放**；新增异常状态 **Laceration**（层数越高近战伤害越高）；Recycler（回收 mod 换 credits）与 Recycler hack；引擎升级 UE 5.7、FSR / DLSS；mini-boss 宝箱给 1 个 decryptor。

## O8 — Steam 公告：CHAOS TERMINAL 小版本（2025-11-06）

- URL：https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1815580768268575
- 抓取日期：2026-11-06
- 支持事实：通关 Zone 3 后解锁 **Chaos Terminal**；通过开 modifier 或提高难度提升 **Chaos Rating**，接 **Chaos Missions**；完成得 **Chaos Fragments**，可换 **16 个独特 weapon chassis**；新增 4 个 mod（Canted Sight、Cross Invoker、Invoker Nuke、360 No Scope）；新增 toggle ADS、ultrawide 支持、术语表页。

## O9 — Steam 公告：Early Access 发售与路线图（2025-08-18）

- URL：https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1808061939478178
- 抓取日期：2026-11-06
- 支持事实：EA 首发内容「Zones 01–03、4 weapons available、Extra hard difficulty modes、Endless Run Mode、Weapon skin terminal」；EA 于 2025-08-19 上线（O9b：https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1808061939508920）。

## O10 — Steam 公告：Pricing Announcement（2026-08-07）

- URL：https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1840310314345544
- 抓取日期：2026-11-06
- 支持事实：2026-08-22 起基础价由 **$19.99 → $29.99**（€26.99 / £23.99），官方称「This is the final price increase」；已有玩家不受影响；demo 进度可继承。

## O11 — Steam 公告：Final Price Increase（2026-08-22）

- URL：https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1841579228671816
- 抓取日期：2026-11-06
- 支持事实：涨价已生效，且「It'll carry through to our 1.0 launch and beyond」——即 $29.99 是 1.0 的基础价。

## O12 — Steam 全局成就解锁率 API

- URL：https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=2615540
- 抓取日期：2026-11-06
- 支持事实：80 个成就的**全局解锁百分比**（例：`ACH_FiveSecondRule` 67.2%、`ACH_Boss01` 50.1%、`ACH_Boss02` 34.2%、`ACH_Boss03` 28.2%、`ACH_Boss04` 10.9%、`ACH_Boss05` 5.0%、`ACH_Boss06` 1.1%、`ACH_RootAccess` 14.2%）。**只给 API 内部名，不含显示名与描述文本**，因此成就页不据此编造描述。

## O13 — PlayStation Store 商品页

- URL：https://store.playstation.com/en-us/concept/10013733
- 抓取日期：2026-11-06
- 支持事实：`Platform: PS5`、`Release: 11/4/2026`、发行 `Playstack Limited`、价格 $29.99、`PS5 Pro Enhanced`、DualSense 振动与扳机效果、离线游玩、1 名玩家、Remote Play、PS Plus Premium 可玩 2 小时 Game Trial、当时 562 个评分平均 4.33。

## O14 — Xbox Store 商品页

- URL：https://www.xbox.com/en-US/games/store/voidbreaker-game-preview/9N9K5QP9G3GL
- 抓取日期：2026-11-06
- 支持事实：`Release date 11/4/2026`；可玩平台 `Xbox Series X|S / PC / Xbox Cloud Gaming / Handheld`；`Single player`；`Optimized for Xbox Series X|S`；Xbox 成就、Xbox 云存档、**Xbox Play Anywhere**；`Included in these subscriptions: Game Pass Premium / PC Game Pass / Game Pass Ultimate`；价格 $29.99，当时促销 $17.99（save $12.00）。

## O15 — 开发商官网 voidbreakergame.com

- URL：https://voidbreakergame.com/
- 抓取日期：2026-11-06
- 支持事实：官方定位文案与 Steam 一致；Buy now 指向 Steam / PlayStation Store / Xbox / **Epic Games Store**；版权行「© 2026 Playstack Ltd, Stubby Games」；Discord 与 X 官方账号链接。

## O16 — Steam Deck 兼容性接口

- URL：https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=2615540
- 抓取日期：2026-11-06
- 支持事实：`resolved_category: 3`，逐项结果为 `DefaultControllerConfigFullyFunctional`、`ControllerGlyphsMatchDeckDevice`、`InterfaceTextIsLegible`、`DefaultConfigurationIsPerformant`（即 Deck Verified 的四项判定）；SteamOS 侧另有 `GameStartupFunctional` 等条目。页面未给「掌机帧数」数字，站内不得写帧数。

## O17 — Steam 公告：0.9.25 demo 补丁（boss 可 stagger）

- URL：https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1806064758638359
- 抓取日期：2026-11-06
- 支持事实：「Bosses can be staggered. Minor destructible elements added.」；Auto Sprint 进设置菜单；教程改进 destruction / staggering / health pickups。

---

## 社区 / 媒体源

## C1 — Steam 玩家评测（聚合，2,665 条）

- URL：https://store.steampowered.com/app/2615540/VOIDBREAKER/ （评测数取自 O1）
- 抓取日期：2026-11-06
- 用途：只作「有人在玩、体量多大」的证据，**不作机制事实来源**。站内不引用单条评论文本（抓取接口未取到正文）。

## C2 — Steam 新闻转载：PlayGround.ru 发售报道（2026-11-04）

- URL：https://steamstore-a.akamaihd.net/news/externalpost/PlayGround.ru%20-%20%D0%BE%D1%84%D0%B8%D1%86%D0%B8%D0%B0%D0%BB%D1%8C%D0%BD%D0%B0%D1%8F%20%D0%B3%D1%80%D1%83%D0%BF%D0%BF%D0%B0/1848557880480816
- 抓取日期：2026-11-06
- 用途：媒体稿，称游戏登陆 PS5 / Xbox Series X|S / PC，并在 Game Pass 内。**与 O13/O14 一致**，仅作交叉印证，不单独作依据。

## E1 — Kotaku 评测（开发商官网首页引用）

- URL：https://kotaku.com/voidbreaker-fps-review-steam-pc-gamepass-titanfall-roguelike-roguelite-2000621067
- 抓取日期：2026-11-06（仅取官网引用的标题，未读正文）
- 用途：媒体评价存在性；不引用其结论当事实。

## 抓取受限说明

- `steamcommunity.com/stats/2615540/achievements`（成就显示名与描述页）在本机网络下连接重置，未能取得；因此成就页只写 O1 的 10 个官方显示名 + O12 的 80 条解锁率，其余按「官方未在可访问页面公开描述」处理，**MUST NOT 编造成就描述**。
- SteamDB 返回 403，未使用。

---

## 按页分配（每页 ≥2 源，≥1 官方）

| 页面 | 官方源 | 社区/媒体源 |
|---|---|---|
| `beginner-guide` | O1 O2 O3 O5 O6 O7 O8 O17 | C1 |
| `weapons-and-unlocks` | O1 O3 O5 O6 O7 O8 | C1 |
| `bosses-guide` | O1 O3 O5 O6 O12 O17 | C1 |
| `tier-list` | O1 O3 O5 O6 O7 O8 | C1 |
| `faq` | O1 O3 O4 O10 O11 O13 O14 O15 O16 | C2 |
| `achievements-guide` | O1 O3 O12 | C1 |
