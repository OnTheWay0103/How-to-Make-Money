# Hoop Land — 页面矩阵（首批 P0）

> 交付：关键词研究员 → 建站协调员核对。来源词库 `keyword-results/hoopland.md`（独立词 271 / 攻略型 93，品类 sim）。
> 素材源见 `keyword-results/hoopland-sources.md`（每页 ≥2 源、≥1 官方）。
> 口径：一个搜索意图 = 一行；页型取 `beginner` / `boss-or-mechanic` / `tier-list` / `faq`；`codes` 类不做（买断制、无兑换码，`---no-codes` 生成）。
> 首批 8 篇内容页 + 模板层 `/tier-list`、`/faq` 两个路由页一并填实（模板空占位不允许上线）。

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| beginner-guide | hoop land beginner guide / how to play hoop land / hoop land tips | 前 2 小时怎么玩：控制、投篮两种模式、防守、六大属性、常见错误 | beginner | P0 | 官方站《Complete Beginner's Guide》+ 官方站《What Is Hoop Land》 | 1,400 |
| custom-league-guide | hoop land custom leagues / how to import league hoop land | 怎么新建/编辑/导入/分享自定义联盟，队数建议，常见故障 | boss-or-mechanic | P0 | 官方站《How to Create a Custom League》+ Steam 商店页（Workshop） | 1,300 |
| career-mode-guide | hoop land career mode / hoop land career mode guide / career mode tips | 自建球员从高中→大学→选秀→职业的流程、养成、奖励 | boss-or-mechanic | P0 | 官方站《What Is Hoop Land》+ OperationsSports 1.20 报道 | 1,300 |
| franchise-mode-guide | hoop land franchise guide / hoop land franchise mode guide | 当 GM：球探、选秀、自由市场、交易、养成、模拟多赛季 | boss-or-mechanic | P0 | 官方站《What Is Hoop Land》+ 官方站《What Is Hoop Land》(模式段) | 1,300 |
| campus-mode-guide | hoop land college mode / hoop land campus mode / college guide | 当大学项目教练：招生 3–5 星、奖学金/NIL、声望、设施、Campus Goals | boss-or-mechanic | P0 | 官方站《What Is Hoop Land》+ Slopranks 1.10 补丁说明 | 1,300 |
| commissioner-mode-guide | hoop land commissioner mode / commissioner mode multiplayer | 掌控整个联盟：规则、扩军、CPU 开关、奖项、无尽头赛季、本地多人 | boss-or-mechanic | P0 | 官方站《What Is Hoop Land》+ Steam 商店页（本地多人） | 1,300 |
| best-builds-guide | hoop land best build / best point guard build in hoopland / hoop land best center build | 职业模式建球员：属性优先级与打法原型（社区口径 + 编辑综合） | tier-list | P0 | 官方站《Complete Beginner's Guide》(属性) + 社区建案文章（标注 Community） | 1,300 |
| shooting-defense-guide | hoop land how to dunk / hoop land how to defend / hoop land how to break ankles / shooting tips | 投篮时机 vs 球员百分比、上篮/扣篮、运球过人、抢断/盖帽/区域防守/全场紧逼 | boss-or-mechanic | P0 | 官方站《Complete Beginner's Guide》+ OperationsSports 1.20 报道 | 1,300 |

## 模板路由页（一并填实，防 S-PLACEHOLDER）

| 路由 | 内容 | 依据 |
|---|---|---|
| `/tier-list` | 「先玩哪个模式」优先级排序（S/A/B/C 四层 + 来源）——不是球队实力榜，避免编造 | 官方站模式段（Franchise 免费 / Commissioner 需 Premium） |
| `/faq` | 8 条事实问答：发售日、价格、平台、联机（仅本地）、云存档、Workshop、内容量、手机/PC 差异 | Steam 商店页 + 官方站 + OperationsSports |

## 未建的页型（记录，不假装完成）

- `codes`：无兑换码，不建（`--no-codes`）。
- 球队/球员实力 Tier List：官方未公布可用于跨队比较的评分，不做（避免编造），改成 `/tier-list` 的「模式优先级」。若后续 GSC 出现球队榜搜索词且官方公布评分，再补。
- 具体球员名单 / 真实 NBA 名单同步：游戏支持自定义导入，官方不内置授权真实名单细节未公布，暂不单开页。
