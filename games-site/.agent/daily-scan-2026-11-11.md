# 每日扫描 2026-11-11

> 窗口：最近 30 天（≥ 2026-10-11）｜预筛：评测 ≥ 10｜闸门：独立词 ≥ 20 且 攻略型词 ≥ 15｜P < 3（探测值是下界，SERP 品牌站另算）｜产能闸 5

## 计数

| 抓到 | 有受众 | 评测不足 | 未发售 | 已采词 | 过闸1 | 可建 |
|---:|---:|---:|---:|---:|---:|---:|
| 3000 | 580 | 2357 | 0 | 12 | 3 | 3 |

## 建站队列

| # | 游戏 | appid | 发售 | D+ | 评测 | 独立词 | 攻略型词 | 攻略型占比 | P |
|--:|---|---:|---|--:|--:|--:|--:|--:|--:|
| 1 | Phantom Blade Zero | 4115450 | 2026-10-28 | 13 | 8890 | 173 | 58 | 32.2% | 0.5 |
| 2 | Silica | 1494420 | 2026-11-03 | 7 | 3700 | 149 | 30 | 19.9% | 0 |
| 3 | Godzilla: Destroy All Monsters Melee Remastered | 4251460 | 2026-11-03 | 7 | 1327 | 79 | 16 | 19.3% | 0 |

## 差一点

- ArcheAge Chronicles（评测 1861，独立词 103，攻略型词 14，P=—，攻略型词 14<15）
- Football Life Simulator（评测 1769，独立词 67，攻略型词 14，P=—，攻略型词 14<15）
- Terrible Lizards（评测 1177，独立词 59，攻略型词 8，P=—，攻略型词 8<15）
- Scam Line（评测 1180，独立词 50，攻略型词 5，P=—，攻略型词 5<15）
- Queen's Domain（评测 3549，独立词 38，攻略型词 8，P=—，攻略型词 8<15）
- Horses of Hoofprint Bay（评测 1330，独立词 27，攻略型词 5，P=—，攻略型词 5<15）
- ROB RUN（评测 7573，独立词 27，攻略型词 2，P=—，攻略型词 2<15）
- Potato Please（评测 1906，独立词 22，攻略型词 0，P=—，攻略型词 0<15）
- Can 'Em All（评测 1867，独立词 4，攻略型词 0，P=—，词不足 4<20）

## 待主 Agent 复核（脚本做不了的部分）

**闸门 2 只做了域名探测，探测看不见 Fextralife / Game8 / IGN Wiki / Fandom 的专属 hub，是下界。**
对队列里每个候选 MUST 再跑 1 条 WebSearch `{游戏名} wiki`，把命中的专属 hub 记厚站，
按 `P = max(探测, SERP)` 复核；`P ≥ 3` 的从队列里划掉并写明证据。

**闸门 3 MUST 人工扫一眼词表**：通用词品牌（Silica / BULWARK / Dream / Rise）会把非游戏词算进攻略型分类。
---

## 主 Agent 复核结果（2026-11-11 当天补跑，闸门 2 取 max）

> 脚本只做了域探测（下界）。以下每个候选补跑 1 条 WebSearch `{游戏名} wiki`，`P = max(探测, SERP)`。

| 候选 | 探测 | SERP | P | 结论 |
|---|---:|---:|---:|---|
| Phantom Blade Zero | 0.5（`phantombladezero.wiki` 18 页薄） | 3.5（Fextralife + Game8 + IGN Wiki 三家该游戏专属 hub） | **3.5** | **跳过**（≥3）。当日曾按探测误建脚手架，已完整回滚：GA4 属性 `563525556` 删除、`dashboard/lib/sites.ts` 与 `.agent/ga4-ids.json` 还原、目录删除、飞书人工表行 `reczz28Y2CpA99iV` 删除并复核为 0 行 |
| Silica | 0 | — | 0 | **跳过**（撞名）。30 个「攻略型词」里 25 个是 `osha silica guidelines` / `silica waste code` 这类二氧化硅粉尘规范，不是游戏词 |
| Godzilla: DAMM Remastered | 0.5 | 2（`godzilladestroyallmonsters.wiki` 34 条 sitemap 厚站 + games.gg hub） | **2** | **建站**（<3）→ `godzillameleewiki` 已由 04:00 轮建成 |
| Find The Needle（14 天/≥30 评测复扫） | 1 | — | 1.5 | **跳过**（撞名）。117 独立词里约一半是 Roblox 同名游戏（`find the needle in the haystack roblox` 一类） |
| ZED ZONE（14 天/≥30 评测复扫） | 0.5（`zedzone.wiki` 0） | 1.5（wikily.gg 厚站 + Fandom 薄站） | **1.5** | 过闸但攻略型词仅 16、独立词 49、噪声 45.6%，闸门 3 素材薄 → 当日不建，窗口滚动后重扫 |

**当日产能**：建 1 站（Godzilla），跳 3 个（1 个竞争、2 个撞名），余 1 个（ZED ZONE）留窗口。
