# Sailwind — 页面矩阵（2026-12-06）

> 输入：`keyword-results/sailwind.md`（211 独立词 / 64 攻略型词，品类 survival，锚定率 89.8%，噪声 10.2%）
> 排除：`sailwind clothing` 系列（同名服装品牌，约 12 条）不进任何页；`sailwind steam charts / steam key / steam price history` 归 FAQ 的信息类，不单独建页。
> 首发 8 页；每页 ≥1,200 词、≥2 独立来源且 ≥1 官方。

| # | 页面 slug | 主词（1–2） | 意图 | 素材源（≥2，含官方） | 优先级 |
|--:|---|---|---|---|---|
| 1 | `beginner-guide` | sailwind beginner guide / sailwind beginner tips / best start | 新玩家开局：选船、第一笔钱、基本操作 | Steam 商店（官方）+ Steam 1.0 新闻（官方）+ Fandom: Al'Ankh Starting Tutorial / Basic Sailing + Steam 社区综合指南 | P0 |
| 2 | `navigation-guide` | sailwind navigation guide / sailwind celestial navigation / dead reckoning | 导航系统：罗盘、三角定位、航位推算、太阳罗盘/六分仪 | Steam 商店（官方）+ Fandom: Navigation + Steam 社区综合指南 + namu.wiki | P0 |
| 3 | `ships-guide` | sailwind best ship / sailwind ships / all boats | 船型对比与选择（Dhow/Kakam/Cog/Sanbuq/Junk/Brig/Jong） | Steam 商店（官方）+ Fandom: Shipyards / Sanbuq / Cog + Steam 讨论「Which Large ship」+ namu.wiki | P0 |
| 4 | `sails-rigging-guide` | sailwind best sails / sailwind rigging guide / sail configuration | 帆与索具：帆型、配平、逆风换舷 | Steam 商店（官方）+ Fandom: Shipyards / Basic Sailing + Steam 社区综合指南 | P0 |
| 5 | `money-trading-guide` | sailwind best way to make money / sailwind trading guide | 经济：任务、贸易、声望、汇率、路线 | Steam 0.39/1.0 新闻（官方）+ Fandom: Sailwind Offices + Steam 讨论「Best way to earn gold」 | P0 |
| 6 | `fishing-cooking-guide` | sailwind fishing guide / sailwind cooking guide / nutrition | 食物系统：钓鱼、营养、防腐、烹饪 | Steam 0.29/0.40 新闻（官方）+ Fandom: Fish / Stove / Smoker + Steam 营养讨论 | P1 |
| 7 | `mods-coop-guide` | sailwind mods / sailwind co op mod / multiplayer | Mod 与联机：BepInEx、SailwindCoop、版本匹配 | Steam 商店（官方，说明无官方多人）+ Nexus: SailwindCoop + Thunderstore / GitHub wiki | P1 |
| 8 | `faq-guide` | sailwind map size / steam deck / save location / death / requirements | 信息型 FAQ：平台、存档、地图、性能 | Steam 商店（官方）+ PCGamingWiki + Fandom: Save Games / FAQ | P1 |

## 站内固定页（模板路由，不占上述 8 页）

- `/tier-list` — 船型与帆 Tier List，标注「截至 1.0（2026-12-05）」
- `/faq` — 跨页高频问答汇总
- `/guides` — 索引

## 内链规则

每页正文至少 2 条站内链接，优先指向同簇页（beginner ↔ navigation ↔ ships ↔ sails；money ↔ fishing；mods ↔ faq）。`related` 用块状 YAML 列表。
