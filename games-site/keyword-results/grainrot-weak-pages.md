# Grain Rot Wiki（grainrotwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-28 → 2026-12-25（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/how-to-repair-weapons-guide | 935 | 12 | 1.28% | 5.9 | 1.28% | 1.00 | grain rot how to repair weapons | — |
| / | 832 | 16 | 1.92% | 15.1 | 0.92% | 2.10 | grain rot | — |
| /guides/game-mechanics-systems-guide | 762 | 4 | 0.52% | 14.0 | 0.92% | 0.57 | grain rot | — |
| /guides/elevator-modifiers-fuse-guide | 407 | 15 | 3.69% | 10.0 | 1.28% | 2.87 | grain rot elevator symbols | — |
| /guides/beginner-guide | 300 | 0 | 0.00% | 36.5 | — | — | grain rot | 样本不足 |
| /guides | 271 | 3 | 1.11% | 6.7 | 1.28% | 0.86 | grain rot wiki | — |
| /guides/all-enemies-guide | 250 | 5 | 2.00% | 11.9 | 0.92% | 2.18 | grain rot enemies | — |
| /guides/multiplayer-matchmaking-guide | 199 | 2 | 1.01% | 12.1 | 0.92% | 1.10 | grain rot how to invite friends | — |
| /guides/outpost-upgrade-guide | 185 | 1 | 0.54% | 11.3 | 0.92% | 0.59 | grain rot basement upgrade | — |
| /guides/solo-guide | 182 | 2 | 1.10% | 12.5 | 0.92% | 1.20 | grain rot solo | — |
| /guides/crafting-resources-guide | 174 | 1 | 0.57% | 17.8 | 0.92% | 0.63 | grain rot guide | — |
| /guides/co-op-guide | 121 | 1 | 0.83% | 17.4 | 0.92% | 0.90 | how many players is grain rot | — |

