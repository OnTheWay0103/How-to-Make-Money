# MONOMOON — Sources per Page

> 抓取日期: 2026-12-04 | 规则: 每页 ≥2 独立来源、≥1 官方；搜索建议与竞对正文不算事实来源。
> 官方 = Steam 商店/官方 API/官方新闻稿/官方公告；社区 = 攻略站/评测（标 [Community]）。

## 官方来源池

| ID | 来源 | URL | 抓取日期 | 用途 |
|---|---|---|---|---|
| O1 | Steam appdetails API（appid 3285880） | https://store.steampowered.com/api/appdetails?appids=3285880&l=english | 2026-12-04 | 名称、发售日 2026-11-11、开发商/发行商 Gentle Giant、Windows、Adventure/Indie、无多人/无工坊、15 成就、配置、语言 |
| O2 | Steam 商店页 | https://store.steampowered.com/app/3285880/ | 2026-12-04 | 商店文案、无战斗/无对话、约 10 小时、键鼠推荐、控制器支持、Steam Deck Verified |
| O3 | Gamespress 官方新闻稿 | https://www.gamespress.com/pl/MONOMOON-Mysterious-Exploration-Driven-Metroidbrainia-Launches-on-Nov- | 2026-12-04 | 2026-11-11 发售、$11.99、10% 首发折扣、10–15 小时、无战斗、point-and-click + metroidvania、Gentle Giant 前作 Spiritfall |
| O4 | Steam 官方公告 1.0.08 Hotfix | https://steamcommunity.com/games/3285880/announcements/detail/667256037088166184 | 2026-12-04 | 版本号边界、低端设备/Steam Deck 菜单修复（用于说明补丁存在，不写具体机制） |

## 社区来源池

| ID | 来源 | URL | 抓取日期 | 用途 |
|---|---|---|---|---|
| C1 | gamesomg — Walkthrough | https://gamesomg.com/monomoon-walkthrough/ | 2026-12-04 | 推进顺序、坐标、电梯 79、红神殿入口与 9 题、符文台 |
| C2 | gamesomg — Map | https://gamesomg.com/monomoon-map/ | 2026-12-04 | 29×18 网格、28 球、Tome 页、8 遗物、5 金羽毛坐标层 |
| C3 | yekpeak — Red Temple | https://yekpeak.com/monomoon-all-red-temple-puzzle-solutions/ | 2026-12-04 | 红神殿 9 题方法与答案 |
| C4 | ninewiki — Red Temple | https://ninewiki.com/puzzle/monomoon-red-temple-puzzle-solutions/ | 2026-12-04 | 红神殿 9 题交叉核对、入口与转盘说明 |
| C5 | guidexon — Red Temple | https://guidexon.com/monomoon-red-temple-puzzle-solutions/ | 2026-12-04 | 第三份红神殿答案核对 |
| C6 | warpnav — 全流程/金羽毛/成就 | https://warpnav.com/monomoon-game-guide | 2026-12-04 | 5 金羽毛步骤、电梯楼层码、15 成就、tome 数字 |
| C7 | ggguides — Translation | https://ggguides.com/guide/monomoon-complete-translation-guide/ | 2026-12-04 | 26 符文、Translation Room (14,18)、无空格密文、示例译词 |
| C8 | 9to5gaming — Map coordinates | https://9to5gaming.com/monomoon-map-coordinates/ | 2026-12-04 | 29×18 网格、坐标原点、两位数字字形、地图顶部月亮图标 |
| C9 | grindnstrat — Map coordinates | https://grindnstrat.com/monomoon-map-coordinates/ | 2026-12-04 | 坐标读法交叉核对 |
| C10 | Screen Hype — Review | https://www.screenhype.co.uk/monomoon-review-a-cosy-world-of-intricate-puzzles/ | 2026-12-04 | 无战斗、键鼠推荐、约 10 小时、单人、地图缺点 |
| C11 | SteamDeckHQ — Verified highlights | https://steamdeckhq.com/news/steam-deck-verified-highlights-11-16-26-11-22-26/ | 2026-12-04 | Steam Deck Verified 交叉核对 |
| C12 | Steam Index — app page | https://steamidx.com/app/monomoon | 2026-12-04 | Steam Deck Verified 状态交叉核对 |

## 逐页来源映射

| 页面 | 官方（≥1） | 社区（≥1） | 结论 |
|---|---|---|---|
| `beginner-guide` | O1, O2, O3 | C1, C10 | ✅ 2 官方 + 2 社区 |
| `runes-translation-guide` | O1, O2 | C7, C8, C6 | ✅ 2 官方 + 3 社区 |
| `red-temple-puzzle-solutions` | O1, O2 | C3, C4, C5, C1 | ✅ 2 官方 + 4 社区 |
| `elevator-codes-guide` | O1, O4 | C1, C6 | ✅ 2 官方 + 2 社区 |
| `golden-feathers-locations` | O1, O2 | C2, C6 | ✅ 2 官方 + 2 社区 |
| `map-coordinates-guide` | O1, O2 | C8, C2, C9 | ✅ 2 官方 + 3 社区 |
| `faq` | O1, O2, O3 | C10, C11, C12 | ✅ 3 官方 + 3 社区 |

## 冲突与未确认记录

| 项 | 冲突/状态 | 处理 |
|---|---|---|
| 红神殿入口坐标 | yekpeak/ninewiki 写 (15,08)；gamesomg 写 (16,08) | 正文写「(15,08)–(16,08) 一带，社区源不一致」，标 [Community] |
| 主线时长 | 官方商店/新闻稿 10–15 小时；评测 11–20+ 小时 | FAQ 写官方 10–15，另注评测体验更长 |
| 金羽毛总数 | 社区有「5 根金羽毛」与「蓝色羽毛收集页」两套 | 区分：金羽毛 = 5 根特殊收集品；蓝羽毛 = 书页收集 |
| Switch/PS5/Xbox | 无任何官方公告 | 写 "not announced as of 2026-12-04"，不编 |
| 多人/工坊 | Steam 分类无 Multi-player / Workshop | 写无多人、无工坊；单人 |
| 具体成就触发 | 仅社区源 | 不在首批逐条写；如需写标 [Community] |
