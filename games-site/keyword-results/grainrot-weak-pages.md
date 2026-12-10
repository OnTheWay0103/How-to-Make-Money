# Grain Rot Wiki（grainrotwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 542 | 9 | 1.66% | 12.0 | 0.94% | 1.76 | grain rot wiki | — |
| /guides/how-to-repair-weapons-guide | 464 | 7 | 1.51% | 5.9 | 1.48% | 1.02 | grain rot how to repair weapons | — |
| /guides/game-mechanics-systems-guide | 447 | 1 | 0.22% | 11.4 | 0.94% | 0.24 | grain rot | 改 title/description |
| /guides/elevator-modifiers-fuse-guide | 270 | 4 | 1.48% | 8.7 | 1.48% | 1.00 | grain rot elevator symbol meaning | — |
| /guides/all-enemies-guide | 193 | 7 | 3.63% | 9.0 | 1.48% | 2.45 | grain rot enemies | — |
| /guides/beginner-guide | 189 | 1 | 0.53% | 26.2 | — | — | grain rot | 样本不足 |
| /guides/outpost-upgrade-guide | 152 | 2 | 1.32% | 9.6 | 1.48% | 0.89 | upgrade outpost | — |
| /guides/multiplayer-matchmaking-guide | 151 | 2 | 1.32% | 9.0 | 1.48% | 0.89 | grain rot player limit | — |
| /guides/solo-guide | 124 | 0 | 0.00% | 14.8 | 0.94% | 0.00 | grain rot guide | 改 title/description |
| /guides/crafting-resources-guide | 104 | 2 | 1.92% | 17.0 | 0.94% | 2.04 | grain rot guide | — |

