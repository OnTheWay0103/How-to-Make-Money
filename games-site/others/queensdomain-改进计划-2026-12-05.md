# Queen's Domain 站改进计划（2026-12-05）

> 站点：`queensdomainwiki`（D+10，上线 2026-11-25）
> 数据：GSC 2026-11-07~12-05；dashboard `/api/traffic`（GA4 30 天）；竞品站点地图盘点
> 现状：8,867 曝光 / 72 点击 / **CTR 0.8%** / 均位 8.4；PV30=103；8 个内容单元（6 篇 + tier-list + faq）
> 竞品：queensdomain.org（26 页）、outputlag.com（25 篇）、queensdomainguide.wiki（20 页）

## 一、问题定义

1. **不是没排名，是没被点**：4 个主页面曝光 7,227、点击 36，CTR 0.5%；同均位下正常 CTR 2–3%。
2. **需求最集中的两块没有专页**：`all chests`（206 曝光 / 8 点击 / CTR 3.8%）与 `shop / what to buy first`（87 曝光）。
3. **页型覆盖不足**：竞品有区域页、关键道具页、清单页；我们只有 6 篇攻略。

## 二、目标（4 周）

| 指标 | 现在 | 4 周目标 |
|---|---:|---:|
| 内容单元 | 8 | 15–20（D+30 口径） |
| CTR（全站） | 0.8% | ≥ 2.0% |
| 月点击 | 72（28 天） | ≥ 150 |
| 收录页 | 8 | 新页全部收录 |

## 三、P0（本周，先做「已有曝光只差接住」）

| # | 动作 | 依据 | 验收 |
|--:|---|---|---|
| 1 | `map-and-treasure-rooms` 改标题/描述，加「All chests vs 5 treasure rooms」节（含 Emptied Coffers 成就说明、可核实的特殊宝箱、公开地图不完整的事实） | chest 簇 206 曝光 / 8 点击；标题无 chests 字样 | 标题含 All Chests；页面词数↑；线上 200 |
| 2 | `endings-and-achievements` 改标题/描述 + 顶部「How to get ending 2 / 3 / 4」速查 | ending 簇 934 曝光 / 3 点击（0.3%） | 标题含 How to Get Each；首屏 3 条直答 |
| 3 | `all-bosses` 标题改 `All Bosses in Order`，首屏加 whale boss 别名说明 | boss 簇 346 曝光 / 6 点击；whale 96 曝光 | 标题含 in Order；whale 在首屏 |
| 4 | `tower-of-knowledge-walkthrough` 标题加 puzzles/books，首屏加 6 行路线速查表 | tower 簇 1,120 曝光 / 5 点击（0.4%） | 标题含 Puzzles；首屏有速查表 |

## 四、P1（D+30 内新增 6 页）

| 页面 | 目标词 | 依据 | 素材 |
|---|---|---|---|
| `shop-and-ancient-coins` | what to buy first / ancient coins / sell treasures | 87 曝光，均位 3.8–9.5 | queensdomain.org NPC/商店页 + 站内 beginner |
| `key-items-and-lenses` | trident keys / storm gem / mask of second sight | 9 查询，均位 2–30 | queensdomain.org trident/mask/lens + outputlag key items |
| `ancient-world-walkthrough` | ancient world walkthrough / lost king ojama | 区域簇 52 曝光 | queensdomain.org ancient world |
| `deimpo-mausoleum-walkthrough` | mausoleum boss / walkthrough | 同上 | outputlag mausoleum |
| `siraatsu-castle-walkthrough` | siraatsu castle bosses / castle lords | 同上 | outputlag castle |
| `silver-skulls-and-mementos` | silver skull locations / memento mirror / all heads | 18 曝光 | outputlag skulls + mementos |

规则：每页 ≥1,200 词、≥2 来源且 ≥1 官方（Steam 商店页）；社区数字标 `community-reported`；不得编造数量/HP/名称。

## 五、P2（观察，暂不做）

- Bestiary 188（竞品有，GSC 仅 4 曝光）
- Witch's Grimoire codes（竞品有，GSC 0 查询；要做必须先核实官方来源）
- FAQ 小项：can't jump / credits / auto put away items / dodge / safe to sell treasures

## 六、执行与验收

1. 写/改 → `node scripts/lint-guides.mjs queensdomainwiki` → `pnpm build` → `seo-check --site queensdomainwiki`（ERROR 0）→ 部署 → 线上 200 / H1=1 / sitemap 含新 slug / 广告位 2 个
2. 提交矩阵与来源：`keyword-results/queensdomain-matrix.md` 增加 P0/P1 行
3. 4 周后（2027-01-05）用 `portfolio-report` 复查：新页 GSC 曝光/点击、CTR 是否到 2%、哪些页无曝光（转 D+60 判断）
4. 风险：区域/道具细节以社区来源为准，官方只覆盖「有这些系统」不覆盖具体地点；若后续官方补丁改动，按周报观察名单处理
