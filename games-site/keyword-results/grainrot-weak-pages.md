# Grain Rot Wiki（grainrotwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 754 | 13 | 1.72% | 16.0 | 0.66% | 2.60 | grain rot | — |
| /guides/how-to-repair-weapons-guide | 662 | 8 | 1.21% | 6.3 | — | — | grain rot how to repair weapons | 样本不足 |
| /guides/game-mechanics-systems-guide | 632 | 2 | 0.32% | 15.7 | 0.66% | 0.48 | grain rot | 改 title/description |
| /guides/beginner-guide | 308 | 0 | 0.00% | 37.4 | — | — | grain rot | 样本不足 |
| /guides/all-enemies-guide | 247 | 7 | 2.83% | 11.7 | 0.66% | 4.28 | grain rot enemies | — |
| /guides/multiplayer-matchmaking-guide | 173 | 1 | 0.58% | 13.2 | 0.66% | 0.87 | grain rot player limit | — |
| /guides/outpost-upgrade-guide | 155 | 1 | 0.65% | 12.5 | 0.66% | 0.97 | grain rot basement upgrade | — |
| /guides/solo-guide | 154 | 0 | 0.00% | 13.9 | 0.66% | 0.00 | grain rot solo | 改 title/description |
| /guides | 149 | 1 | 0.67% | 6.2 | — | — | grain rot wiki | 样本不足 |
| /guides/crafting-resources-guide | 147 | 1 | 0.68% | 19.3 | 0.66% | 1.03 | grain rot guide | — |
| /guides/co-op-guide | 120 | 1 | 0.83% | 15.6 | 0.66% | 1.26 | grain rot coop | — |

