# Grain Rot Wiki（grainrotwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-25 → 2026-12-22（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/how-to-repair-weapons-guide | 836 | 12 | 1.44% | 6.0 | — | — | grain rot how to repair weapons | 样本不足 |
| / | 819 | 14 | 1.71% | 15.4 | 0.94% | 1.82 | grain rot | — |
| /guides/game-mechanics-systems-guide | 712 | 4 | 0.56% | 14.7 | 0.94% | 0.60 | grain rot | — |
| /guides/beginner-guide | 311 | 0 | 0.00% | 36.7 | — | — | grain rot | 样本不足 |
| /guides/all-enemies-guide | 257 | 6 | 2.33% | 11.6 | 0.94% | 2.48 | grain rot enemies | — |
| /guides | 233 | 2 | 0.86% | 6.5 | — | — | grain rot wiki | 样本不足 |
| /guides/multiplayer-matchmaking-guide | 184 | 2 | 1.09% | 12.5 | 0.94% | 1.16 | grain rot how to invite friends | — |
| /guides/outpost-upgrade-guide | 178 | 2 | 1.12% | 11.6 | 0.94% | 1.19 | grain rot basement upgrade | — |
| /guides/solo-guide | 171 | 1 | 0.58% | 13.1 | 0.94% | 0.62 | grain rot guide | — |
| /guides/crafting-resources-guide | 161 | 1 | 0.62% | 19.0 | 0.94% | 0.66 | grain rot guide | — |
| /guides/co-op-guide | 126 | 1 | 0.79% | 17.0 | 0.94% | 0.84 | how many players is grain rot | — |

