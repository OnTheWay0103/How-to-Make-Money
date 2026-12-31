# Grain Rot Wiki（grainrotwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/how-to-repair-weapons-guide | 1130 | 11 | 0.97% | 5.9 | 1.61% | 0.61 | grain rot repair items | — |
| / | 823 | 18 | 2.19% | 14.7 | 0.79% | 2.76 | grain rot | — |
| /guides/game-mechanics-systems-guide | 751 | 4 | 0.53% | 13.9 | 0.79% | 0.67 | grain rot | — |
| /guides/elevator-modifiers-fuse-guide | 429 | 16 | 3.73% | 9.8 | 1.61% | 2.32 | grain rot elevator symbols | — |
| /guides | 311 | 5 | 1.61% | 6.8 | 1.61% | 1.00 | grain rot wiki | — |
| /guides/beginner-guide | 276 | 0 | 0.00% | 37.0 | — | — | grain rot | 样本不足 |
| /guides/all-enemies-guide | 267 | 5 | 1.87% | 11.8 | 0.79% | 2.36 | grain rot enemies | — |
| /guides/outpost-upgrade-guide | 183 | 1 | 0.55% | 11.1 | 0.79% | 0.69 | grain rot basement upgrade | — |
| /guides/crafting-resources-guide | 169 | 1 | 0.59% | 16.7 | 0.79% | 0.75 | grain rot guide | — |
| /guides/solo-guide | 161 | 2 | 1.24% | 12.3 | 0.79% | 1.57 | grain rot solo | — |
| /guides/co-op-guide | 126 | 1 | 0.79% | 17.1 | 0.79% | 1.00 | how many players is grain rot | — |

