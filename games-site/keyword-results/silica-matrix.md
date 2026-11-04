# Silica — 页面矩阵（词 → 页 → 意图 → 素材源 → 优先级）

> 生成日期：2026-11-04 | 依据：`keyword-results/silica.md`（168 条脚本词，人工复核游戏相关 ≈52 条）
> 游戏：Silica（FPS/RTS 混合，Martin "Dram" Melichárek / Bohemia Interactive，1.0 于 2026-11-03 发售，$24.99，Windows）
> 品牌污染：`Silica` 是通用词（硅材料/健康/SAO 角色），**全站标题必须带 `Silica game` 或 `Silica RTS` 限定**。

## 分组原则

- 一个搜索意图 = 一个内页；不设 `gameplay` / `general` 这类大空类。
- 页型是候选池，不是必建清单；首批只做 P0。
- 买断制、无兑换码 → **不做 codes 页**（用 `--no-codes` 生成站点）。

## P0（首批必建，5–8 页）

| # | 页面 slug | 页型 | 目标搜索意图 | 主要词（来源） | 素材源 | 优先级 |
|---|-----------|------|--------------|----------------|--------|:--:|
| 1 | `beginner-guide` | 新手入门 | 第一次玩、指挥官 vs 步兵怎么选、资源与科技怎么起 | silica beginner guide / silica how to play / silica game tips and tricks / silica guide（google_suggest:后缀:guide、探针:skills） | Steam 商店页 + silicagame.com 首页 + Steam 1.0 公告 | P0 |
| 2 | `factions-guide` | 核心机制 | Sol / Centauri / Aliens 三方差异与选择 | silica game factions / silica game aliens / silica how to play aliens（google_suggest:品牌+game、后缀:how to play with friends） | silicagame.com 首页（3 阵营）+ Steam 1.0 公告（Centauri 战役）+ 官方 V0.9 单位拆分 | P0 |
| 3 | `units-and-structures` | 速查/核心机制 | 单位、建筑、资源链与科技层级 | silica game units / silica units / silica structures（google_suggest:品牌+game） | 官方 V0.9 公告（21 单位 / 13 建筑、HQ/Nest 链接、科技层级）+ Steam 商店页 + 官网 | P0 |
| 4 | `campaign-guide` | 深度攻略 | 1.0 Centauri 战役怎么打、存档与关卡结构 | silica campaign / silica 1.0 campaign / silica story（google_suggest:品牌+game、后缀:update） | Steam「Silica 1.0 Is Out Now!」（2026-11-03）+ Devblog #07（2026-10-16） | P0 |
| 5 | `multiplayer-crossplay-faq` | FAQ | 联机、跨平台、人数、怎么和朋友一起玩 | is silica crossplay / silica coop / silica game multiplayer / silica how many players / silica how to play with friends（google_suggest:后缀:crossplay、multiplayer、how to play with friends） | Steam 商店页 categories（Online PvP / Online Co-op / Workshop）+ Steam 1.0 公告（1v1 matchmaking）+ 官网（Strategy / Siege） | P0 |
| 6 | `system-requirements` | FAQ/购买 | 配置、平台、价格、Steam Deck | silica requirements / silica steam deck / silica ps5 / silica ps4 / silica price / silica steam（google_suggest:探针:steam、ps5、后缀:price） | Steam appdetails（最低/推荐配置、Windows-only、$24.99）+ Steam 商店页 | P0 |
| 7 | `workshop-mods-guide` | 核心机制 | Steam Workshop、地图/场景分享、MOD | silica game mods / silica nexus mods / silica rts mods / silica workshop（google_suggest:后缀:mods、品牌+game） | Steam 1.0 公告（Workshop 上线）+ Steam 商店页 categories（Steam Workshop）+ 官网 sandbox 说明 | P0 |
| 8 | `patch-notes-1-0` | 更新日志 | 1.0 改了什么、值不值得回归 | silica game update / silica 1.0 release date / silica patch notes（google_suggest:后缀:update、release date） | Steam 1.0 公告 + Devblog #07 + 官方 V0.9 / 0.9.27 补丁页 | P0 |

## P1（首批之后，按 PV 再决定）

| # | 页面 slug | 页型 | 目标搜索意图 | 主要词 | 素材源 | 优先级 |
|---|-----------|------|--------------|--------|--------|:--:|
| 9 | `commander-vs-infantry` | 新手/玩法 | 指挥官视角和 FPS 视角哪个适合我 | silica commander / silica fps / silica strategy（google_suggest:品牌+game） | 官网「Choose between two gameplays」+ Steam 1.0 公告（4 种玩法） | P1 |
| 10 | `dedicated-server-guide` | 核心机制 | 自建服务器、联机稳定性 | silica dedicated server（google_suggest:后缀:multiplayer 衍生） | Steam 1.0 公告（dedicated server reliability）+ 官网 Dedicated Server | P1 |
| 11 | `performance-fix-guide` | 排障 | 卡顿、崩溃、联机掉线 | silica crashing / silica performance（google_suggest:后缀:crossplay、探针:skills） | Steam 公告（性能优化条目）+ 官方补丁页 | P1（需真实反馈再写） |

## 明确不做

| 词 | 原因 |
|----|------|
| `silica codes` | 买断制无兑换码，写了是骗点击（`--no-codes`） |
| `silica price per ton` / `silica gel` / `silica sand` / `silica supplement` | 硅材料/健康噪声，非游戏意图 |
| `silica wiki sao` / `silica skills saoif` | SAO 角色撞名 |
| `pax silica update` | 菲律宾政务/活动，非游戏 |
| `silica game trainer` | 修改器意图，不建页（避免引导作弊） |

## 内链结构

```
beginner-guide ── factions-guide ── units-and-structures
      │                 │                    │
      ├── campaign-guide ┘                    │
      ├── multiplayer-crossplay-faq ──────────┘
      ├── system-requirements
      ├── workshop-mods-guide
      └── patch-notes-1-0
```

每篇正文内链 3–5 条，全部指向本表内已存在的 slug。
