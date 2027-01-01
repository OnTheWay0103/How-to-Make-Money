# Grain Rot Wiki（grainrotwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/how-to-repair-weapons-guide | 1185 | 11 | 0.93% | 5.9 | 1.30% | 0.71 | grain rot repair items | — |
| / | 801 | 15 | 1.87% | 13.7 | 0.73% | 2.55 | grain rot | — |
| /guides/game-mechanics-systems-guide | 750 | 4 | 0.53% | 13.2 | 0.73% | 0.73 | grain rot | — |
| /guides/elevator-modifiers-fuse-guide | 439 | 17 | 3.87% | 9.4 | 1.30% | 2.98 | grain rot elevator symbols | — |
| /guides | 325 | 6 | 1.85% | 7.0 | 1.30% | 1.42 | grain rot wiki | — |
| /guides/beginner-guide | 256 | 0 | 0.00% | 34.7 | — | — | grain rot | 样本不足 |
| /guides/outpost-upgrade-guide | 174 | 1 | 0.57% | 9.9 | 1.30% | 0.44 | grain rot basement upgrade | 改 title/description |
| /guides/crafting-resources-guide | 156 | 1 | 0.64% | 13.4 | 0.73% | 0.87 | grain rot guide | — |
| /guides/solo-guide | 154 | 2 | 1.30% | 9.1 | 1.30% | 1.00 | grain rot solo | — |
| /guides/co-op-guide | 121 | 1 | 0.83% | 16.7 | 0.73% | 1.13 | how many players is grain rot | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（29.7%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/how-to-repair-weapons-guide | 0.93% | 12 | 41.67% | 12.0pt | 样本不足 |
| / | 1.87% | 39 | 30.77% | 1.1pt | — |
| /guides/game-mechanics-systems-guide | 0.53% | 7 | 42.86% | 13.2pt | 样本不足 |
| /guides/elevator-modifiers-fuse-guide | 3.87% | 21 | 28.57% | -1.1pt | — |
| /guides | 1.85% | 8 | 62.50% | 32.8pt | 样本不足 |

