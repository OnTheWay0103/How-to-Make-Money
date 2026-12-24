# Grain Rot Wiki（grainrotwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/how-to-repair-weapons-guide | 895 | 12 | 1.34% | 5.9 | 1.34% | 1.00 | grain rot how to repair weapons | — |
| / | 825 | 14 | 1.70% | 15.2 | 0.93% | 1.82 | grain rot | — |
| /guides/game-mechanics-systems-guide | 739 | 4 | 0.54% | 14.4 | 0.93% | 0.58 | grain rot | — |
| /guides/elevator-modifiers-fuse-guide | 403 | 14 | 3.47% | 10.0 | 1.34% | 2.59 | grain rot elevator symbols | — |
| /guides/beginner-guide | 308 | 0 | 0.00% | 36.9 | — | — | grain rot | 样本不足 |
| /guides | 254 | 3 | 1.18% | 6.5 | 1.34% | 0.88 | grain rot wiki | — |
| /guides/all-enemies-guide | 252 | 6 | 2.38% | 11.7 | 0.93% | 2.56 | grain rot enemies | — |
| /guides/multiplayer-matchmaking-guide | 191 | 2 | 1.05% | 12.3 | 0.93% | 1.13 | grain rot how to invite friends | — |
| /guides/outpost-upgrade-guide | 182 | 1 | 0.55% | 11.4 | 0.93% | 0.59 | grain rot basement upgrade | — |
| /guides/solo-guide | 180 | 2 | 1.11% | 12.7 | 0.93% | 1.19 | grain rot guide | — |
| /guides/crafting-resources-guide | 168 | 1 | 0.60% | 18.3 | 0.93% | 0.64 | grain rot guide | — |
| /guides/co-op-guide | 123 | 1 | 0.81% | 17.2 | 0.93% | 0.87 | how many players is grain rot | — |

