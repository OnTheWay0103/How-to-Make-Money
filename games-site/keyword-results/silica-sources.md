# Silica — 素材来源（每页 ≥2 源且 ≥1 官方）

> 采集日期：2026-11-04（America/New_York 2026-11-03 晚）
> 原则：官方来源定义见 `docs/STRATEGY-内容生产.md`。搜索建议、竞对正文、聚合站转述**不算事实来源**；无法一手核实的数值一律标 `[Unconfirmed]` 或不写。

## 官方来源清单

| # | 来源 | URL | 抓取方式 | 能支撑的事实 |
|---|------|-----|----------|--------------|
| O1 | Steam 商店页（appid 1494420） | https://store.steampowered.com/app/1494420/Silica/ | `appdetails` API 直连（DNS 污染，`--resolve store.steampowered.com:443:104.83.198.104`） | 游戏名、发售日 2026-11-03（1.0）、开发者 Martin "Dram" Melichárek、发行 Bohemia Interactive、$24.99、Windows-only、Action/Indie/Strategy、Single-player / Multi-player / PvP / Online PvP / Co-op / Online Co-op / Steam Workshop / Family Sharing、4525 条推荐、配置要求 |
| O2 | Steam 官方公告「Silica 1.0 Is Out Now!」 | https://store.steampowered.com/news/app/1494420（2026-11-03 条目） | `ISteamNews/GetNewsForApp` API | EA 3 年多后转 1.0；Centauri 剧情战役（全语音简报、3D 星球战争地图、任务中随时存档、自动检查点）；Centauri Jet Bike；1v1 matchmaking（选阵营、ban 地图）；Steam Workshop；阵型/精确指令/双击选中同类；四种玩法（战役 / 策略合作 / 竞争 1v1 / 指挥官或步兵） |
| O3 | Steam 官方 Devblog #07 | 同上（2026-10-16 条目） | `ISteamNews` API | 1.0 发售日官宣；战役功能细节；存档「save anywhere + picture preview」；检查点；阵型/倒车/双击选中；沙盒改进 |
| O4 | Silica 官网首页 | https://silicagame.com/ | curl 直连（HTTP 200，255 KB） | 「up to 3 factions battle for control over the planet of Baltarus」；两大人类军队 + 领地外星人；Commander（轨道视角，部署 Harvester 采 silica crystal fields、建造建筑）vs Infantry（FPS，可驾驶 Harvester / Light Quad / Siege Tank 等）；Strategy 与 Siege 模式；所有 3 种模式都可 FPS 游玩；5 种游戏模式 |
| O5 | 官方 V0.9「Unit split」补丁页 | https://silicagame.com/news/update_09 | WebFetch（HTTP 200） | V0.9 一次加 **21 个新单位 + 13 个新建筑**，Sol / Centauri 拆分；科技层级改为**队伍级**（Research Facility / Quantum Cortex 被毁掉回 tier 0，重建恢复）；建筑脱离 HQ/Nest 会衰减/停产/炮塔失效；HQ 建造半径 600 m；FPS 玩家可指挥最多 8 个 AI 单位；新地图 Crystal Chasm、Whispering Plains |
| O6 | 官方 0.9.27 / 0.8.105 / 0.8.138 补丁页 | https://silicagame.com/news/update_09_27 等 | sitemap 列出的官方 news 页 | 碰撞规避、Harvester 卡精炼厂等修复条目的版本背景 |
| O7 | 官方合作模式公告 | Steam news 2026-09-10「Cooperative Strategy Game Mode, Repairs & New RTS Tools Are Here!」 | `ISteamNews` API | 合作策略模式（对抗 AI、可选难度，仍标 WIP）；Commander AI 升级；Repair Rig / Repair Truck；可指挥固定炮塔、多选生产建筑、单位指令面板、双击选同类、建筑可出售；步兵受击找掩体；Dreadnought 环绕目标 |
| O8 | 官方运输/指令公告 | Steam news 2026-07-14「New Command Options & Troop Transports Are Here!」 | `ISteamNews` API | Attack / Defend 指令；步兵上运输载具；Harvester 保护；V0.9.38 补丁条目 |
| O9 | 官方 1.0 价格调整公告 | Steam news 2026-10-26「20% Off Before Silica 1.0 - And a Price Update」 | `ISteamNews` API（标题与日期） | 1.0 前 20% 折扣 + 价格调整（正文未逐字引用，价格以 O1 为准） |

## 二手/竞对来源（只做缺口参考，不作事实来源）

| 来源 | URL | 用途 | 限制 |
|------|-----|------|------|
| Silica Fandom | https://silica.fandom.com/ | 竞争厚度参考（分析报告口径：≈114 页，偏数据表） | 本机 curl 两次超时（连接被拒/超时），**本轮未读到正文**；不引用其任何条目 |
| Shockbyte 阵营指南 | https://shockbyte.com/blog/which-silica-faction-should-you-play | 只用于确认「阵营讨论存在」 | 站点直连 403；搜索摘要中的单位清单**未一手复核 → 不写具体数值/强弱结论** |
| Rock Paper Shotgun 1.0 报道 | https://www.rockpapershotgun.com/silica-an-fps-and-rts-hybrid-... | 只用于确认媒体已报道 1.0 | WebFetch 被拒；不引用其观点 |
| Wikipedia | https://en.wikipedia.org/wiki/Silica_(video_game) | 开发史交叉参考 | 本机超时；不引用 |

## 允许写入的事实白名单

只允许写以下内容；其余一律标 `[Unconfirmed]` 或不写：

- 名称 / 开发者 / 发行商 / 发售日 / 价格 / 平台（O1）
- 标签与模式（O1：Single-player、Multi-player、PvP、Online PvP、Co-op、Online Co-op、Steam Workshop、Family Sharing）
- 配置要求（O1 原文数值）
- 4525 条 Steam 推荐（O1，抓取时点）
- 三方阵营 = 两个人类军队 + 外星人；星球 Baltarus；资源 silica crystal fields（O4）
- Commander / Infantry 双视角；Strategy / Siege 模式；三种模式都可 FPS（O4）
- V0.9 的 21 单位 / 13 建筑总量、科技队伍级、HQ/Nest 链接、600 m 建造半径、8 个 AI 跟随（O5）
- 1.0 的战役 / 1v1 / Workshop / 阵型 / 存档 / Jet Bike / 合作模式 / 修理车 / 运输载具（O2/O3/O7/O8）

## 禁止事项

- MUST NOT 编造单位数值（伤害、护甲、射程、造价、建造时间）。
- MUST NOT 编造战役关卡名、Boss 名、角色名。
- MUST NOT 把 Shockbyte/搜索摘要里的单位清单当官方事实写入；如需提「Sol 偏悬浮、Centauri 偏装甲」这类玩法概括，只能作为 `[Community]` 观察且不附数值。
- MUST NOT 写 crossplay 支持主机：O1 平台只有 Windows，无主机版证据。
- MUST NOT 写「Silica 有 codes」。
