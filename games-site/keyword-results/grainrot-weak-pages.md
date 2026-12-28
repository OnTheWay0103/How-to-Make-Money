# Grain Rot Wiki（grainrotwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-30 → 2026-12-27（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/how-to-repair-weapons-guide | 940 | 12 | 1.28% | 5.9 | — | — | grain rot how to repair weapons | 样本不足 |
| / | 815 | 16 | 1.96% | 15.0 | 0.83% | 2.38 | grain rot | — |
| /guides/game-mechanics-systems-guide | 753 | 4 | 0.53% | 14.1 | 0.83% | 0.64 | grain rot | — |
| /guides/beginner-guide | 294 | 0 | 0.00% | 37.0 | — | — | grain rot | 样本不足 |
| /guides | 275 | 3 | 1.09% | 6.7 | — | — | grain rot wiki | 样本不足 |
| /guides/all-enemies-guide | 256 | 5 | 1.95% | 11.8 | 0.83% | 2.36 | grain rot enemies | — |
| /guides/outpost-upgrade-guide | 183 | 1 | 0.55% | 11.1 | 0.83% | 0.66 | grain rot basement upgrade | — |
| /guides/solo-guide | 177 | 2 | 1.13% | 11.6 | 0.83% | 1.37 | grain rot solo | — |
| /guides/crafting-resources-guide | 170 | 1 | 0.59% | 17.5 | 0.83% | 0.71 | grain rot guide | — |
| /guides/co-op-guide | 121 | 1 | 0.83% | 17.3 | 0.83% | 1.00 | how many players is grain rot | — |

